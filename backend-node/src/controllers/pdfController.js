// src/controllers/pdfController.js
const Card = require('../models/Card');
const { generateCardPdf } = require('../services/pdfService');

/**
 * GET /api/cards/:id/pdf
 * Generates and streams a PDF of the card.
 * Verifies the authenticated user owns the card.
 */
async function generatePdf(req, res) {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const card = await Card.findOne({ _id: id, userId }).lean();
    if (!card) {
      return res.status(404).json({ error: 'Card not found' });
    }

    const filename = `${card.recipient || 'card'}-${card.occasion || 'memory'}.pdf`
      .replace(/[^a-zA-Z0-9\-_.]/g, '_');

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${filename}"`,
    });

    const pdfStream = generateCardPdf(card);
    pdfStream.pipe(res);
  } catch (err) {
    console.error('PDF generation error:', err);
    res.status(500).json({ error: 'Failed to generate PDF' });
  }
}

module.exports = { generatePdf };
