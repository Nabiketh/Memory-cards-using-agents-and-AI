// src/routes/pdf.js
const express = require('express');
const { param, validationResult } = require('express-validator');
const router = express.Router();
const protect = require('../middleware/auth');
const pdfController = require('../controllers/pdfController');

// GET /api/cards/:id/pdf – download card as PDF
router.get(
  '/:id/pdf',
  protect,
  [param('id').isMongoId()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    await pdfController.generatePdf(req, res);
  }
);

module.exports = router;
