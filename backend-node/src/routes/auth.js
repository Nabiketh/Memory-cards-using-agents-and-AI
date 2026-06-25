// src/routes/auth.js
const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();

const { registerUser, loginUser } = require('../controllers/authController');

// Register
router.post(
  '/register',
  [
    body('email').isEmail().withMessage('Invalid email'),
    body('password').isLength({ min: 6 }).withMessage('Password too short'),
    body('name').notEmpty().withMessage('Name required'),
  ],
  registerUser
);

// Login
router.post(
  '/login',
  [
    body('email').isEmail(),
    body('password').notEmpty(),
  ],
  loginUser
);

module.exports = router;
