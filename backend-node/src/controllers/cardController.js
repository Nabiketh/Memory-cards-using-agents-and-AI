// src/controllers/cardController.js
const { validationResult } = require('express-validator');
const Card = require('../models/Card');
const aiService = require('../services/aiService');

function normalizeMemories(memories) {
  if (Array.isArray(memories)) {
    return memories.map((memory) => String(memory).trim()).filter(Boolean);
  }

  if (typeof memories === 'string') {
    return memories
      .split(/\r?\n/)
      .map((memory) => memory.trim())
      .filter(Boolean);
  }

  return [];
}

/**
 * POST /api/cards/generate
 * Generates a greeting card via the AI service and stores it.
 * Accepts field names from frontend (recipient) and normalises them.
 */
exports.generateCard = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  // Accept both field names from frontend
  const recipient_name = req.body.recipient_name || req.body.recipient;
  const { relationship, occasion } = req.body;
  const matter = typeof req.body.matter === 'string' ? req.body.matter.trim() : '';
  const memories = normalizeMemories(req.body.memories);

  const userId = req.user.id;

  if (!recipient_name) {
    return res.status(400).json({ error: 'Recipient name is required' });
  }

  try {
    const generated = await aiService.generateCardFromMemories({
      recipient_name,
      relationship,
      occasion,
      memories,
      matter,
    });

    const cardDoc = new Card({
      userId,
      recipient: recipient_name,
      occasion,
      relationship,
      matter,
      memories,
      generated: {
        title: generated.title || `Happy ${occasion}`,
        theme: generated.theme || occasion,
        pages: generated.pages || (generated.message ? [generated.message] : [`Happy ${occasion}, ${recipient_name}!`]),
        closing: generated.closing || '',
        agent: generated.agent || null,
      },
    });

    const savedCard = await cardDoc.save();

    // Return a flattened response the frontend expects
    res.status(201).json({
      card: {
        _id: savedCard._id,
        recipient: savedCard.recipient,
        occasion: savedCard.occasion,
        relationship: savedCard.relationship,
        matter: savedCard.matter,
        memories: savedCard.memories,
        title: savedCard.generated.title,
        message: savedCard.generated.pages.join('\n\n'),
        theme: savedCard.generated.theme,
        closing: savedCard.generated.closing,
        agent: savedCard.generated.agent,
        createdAt: savedCard.createdAt,
        updatedAt: savedCard.updatedAt,
      },
    });
  } catch (err) {
    console.error('Card generation error:', err);
    res.status(500).json({ error: 'Failed to generate card' });
  }
};

/**
 * Helper to flatten a card document for the frontend
 */
function flattenCard(card) {
  return {
    _id: card._id,
    recipient: card.recipient,
    occasion: card.occasion,
    relationship: card.relationship,
    matter: card.matter || '',
    memories: card.memories,
    title: card.generated?.title || 'Untitled Card',
    message: card.generated?.pages?.join('\n\n') || '',
    theme: card.generated?.theme || '',
    closing: card.generated?.closing || '',
    agent: card.generated?.agent || null,
    createdAt: card.createdAt,
    updatedAt: card.updatedAt,
  };
}

/**
 * GET /api/cards
 * Returns all cards for the authenticated user, newest first.
 */
exports.getAllCards = async (req, res) => {
  const userId = req.user.id;
  try {
    const cards = await Card.find({ userId })
      .sort({ createdAt: -1 })
      .lean();
    res.json({ cards: cards.map(flattenCard) });
  } catch (err) {
    console.error('Fetch cards error:', err);
    res.status(500).json({ error: 'Failed to fetch cards' });
  }
};

/**
 * GET /api/cards/:id
 * Retrieves a single card by its MongoDB ID, ensuring ownership.
 */
exports.getCardById = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;
  try {
    const card = await Card.findOne({ _id: id, userId }).lean();
    if (!card) {
      return res.status(404).json({ error: 'Card not found' });
    }
    res.json({ card: flattenCard(card) });
  } catch (err) {
    console.error('Get card error:', err);
    res.status(500).json({ error: 'Failed to retrieve card' });
  }
};

/**
 * DELETE /api/cards/:id
 * Deletes a card, ensuring ownership.
 */
exports.deleteCard = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;
  try {
    const card = await Card.findOneAndDelete({ _id: id, userId });
    if (!card) {
      return res.status(404).json({ error: 'Card not found' });
    }
    res.json({ message: 'Card deleted successfully' });
  } catch (err) {
    console.error('Delete card error:', err);
    res.status(500).json({ error: 'Failed to delete card' });
  }
};
