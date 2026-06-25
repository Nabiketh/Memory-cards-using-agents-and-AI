// src/routes/cards.js
const express = require('express');
const { body, param, validationResult } = require('express-validator');
const router = express.Router();

const {
  generateCard,
  getAllCards,
  getCardById,
  deleteCard,
} = require('../controllers/cardController');

// JWT auth middleware
const protect = require('../middleware/auth');

// POST /api/cards/generate
router.post(
  '/generate',
  protect,
  [
    body('recipient').optional().notEmpty().withMessage('Recipient name required'),
    body('recipient_name').optional().notEmpty(),
    body('relationship').notEmpty().withMessage('Relationship required'),
    body('occasion').notEmpty().withMessage('Occasion required'),
    body('matter').custom((value, { req }) => {
      const hasMatter = typeof value === 'string' && value.trim().length > 0;
      const hasMemories = Array.isArray(req.body.memories)
        ? req.body.memories.some((memory) => String(memory).trim().length > 0)
        : typeof req.body.memories === 'string' && req.body.memories.trim().length > 0;

      if (!hasMatter && !hasMemories) {
        throw new Error('Card matter or memories required');
      }

      return true;
    }),
  ],
  generateCard
);

// GET /api/cards – list recent cards for the logged-in user
router.get('/', protect, getAllCards);

// GET /api/cards/:id – fetch specific card
router.get('/:id', protect, [param('id').isMongoId()], getCardById);

// DELETE /api/cards/:id – delete a card
router.delete('/:id', protect, [param('id').isMongoId()], deleteCard);

module.exports = router;
