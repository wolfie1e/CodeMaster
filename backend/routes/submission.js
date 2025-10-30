const express = require('express');
const router = express.Router();
const { createSubmission, getSubmission, getUserSubmissions } = require('../controllers/submissionController');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/submissions
// @desc    Submit code for judging
// @access  Private
router.post('/', protect, createSubmission);

// @route   GET /api/submissions/:id
// @desc    Get submission by ID
// @access  Private
router.get('/:id', protect, getSubmission);

// @route   GET /api/submissions/user/:userId
// @desc    Get user's submissions
// @access  Private
router.get('/user/:userId', protect, getUserSubmissions);

module.exports = router;