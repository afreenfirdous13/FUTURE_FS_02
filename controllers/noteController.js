const { body, validationResult } = require('express-validator');
const Note = require('../models/Note');
const Lead = require('../models/Lead');

// @desc    Add a note to a lead
// @route   POST /api/notes/:leadId
// @access  Private
const addNote = [
  body('content').notEmpty().withMessage('Note content is required'),
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: errors.array().map((e) => e.msg).join(', ')
        });
      }

      // Verify lead exists
      const lead = await Lead.findById(req.params.leadId);
      if (!lead) {
        return res.status(404).json({
          success: false,
          message: 'Lead not found'
        });
      }

      const note = await Note.create({
        leadId: req.params.leadId,
        content: req.body.content,
        createdBy: req.admin ? req.admin.name : 'Admin'
      });

      res.status(201).json({
        success: true,
        data: note
      });
    } catch (error) {
      next(error);
    }
  }
];

// @desc    Get all notes for a lead
// @route   GET /api/notes/:leadId
// @access  Private
const getNotes = async (req, res, next) => {
  try {
    // Verify lead exists
    const lead = await Lead.findById(req.params.leadId);
    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found'
      });
    }

    const notes = await Note.find({ leadId: req.params.leadId }).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: notes
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { addNote, getNotes };
