const express = require('express');
const router = express.Router();
const { login, getMe, register } = require('../controllers/authController');
const auth = require('../middleware/auth');

// POST /api/auth/login
router.post('/login', login);

// GET /api/auth/me (protected)
router.get('/me', auth, getMe);

// POST /api/auth/register
router.post('/register', register);

module.exports = router;
