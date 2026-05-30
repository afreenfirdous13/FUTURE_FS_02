const express = require('express');
const router = express.Router();
const {
  getLeads,
  getLead,
  createLead,
  createPublicLead,
  updateLead,
  deleteLead,
  getLeadStats,
  exportLeads
} = require('../controllers/leadController');
const auth = require('../middleware/auth');

// GET /api/leads/stats (protected) — MUST be before /:id
router.get('/stats', auth, getLeadStats);

// GET /api/leads/export (protected) — MUST be before /:id
router.get('/export', auth, exportLeads);

// GET /api/leads (protected)
router.get('/', auth, getLeads);

// GET /api/leads/:id (protected)
router.get('/:id', auth, getLead);

// POST /api/leads (protected)
router.post('/', auth, createLead);

// POST /api/leads/public (NOT protected)
router.post('/public', createPublicLead);

// PUT /api/leads/:id (protected)
router.put('/:id', auth, updateLead);

// DELETE /api/leads/:id (protected)
router.delete('/:id', auth, deleteLead);

module.exports = router;
