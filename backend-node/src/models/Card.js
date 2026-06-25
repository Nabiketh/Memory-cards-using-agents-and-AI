// src/models/Card.js
const mongoose = require('mongoose');

const cardSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  recipient: { type: String, required: true },
  occasion: { type: String, required: true },
  relationship: { type: String, required: true },
  matter: { type: String, default: '' },
  memories: [{ type: String }],
  generated: {
    title: String,
    theme: String,
    pages: [String],
    closing: String,
    agent: { type: mongoose.Schema.Types.Mixed },
  },
}, { timestamps: true });

module.exports = mongoose.model('Card', cardSchema);
