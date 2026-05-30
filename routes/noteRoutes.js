const express = require('express');
const router = express.Router();
const { addNote, getNotes } = require('../controllers/noteController');
const auth = require('../middleware/auth');

// POST /api/notes/:leadId (protected)
router.post('/:leadId', auth, addNote);

// GET /api/notes/:leadId (protected)
router.get('/:leadId', auth, getNotes);

module.exports = router;
