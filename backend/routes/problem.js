const express = require('express');
const router = express.Router();
const { getProblems, getProblemById, createProblem } = require('../controllers/problemController');

// @route   GET /api/problems
// @desc    Get all problems
// @access  Public
router.get('/', getProblems);

// @route   GET /api/problems/:id
// @desc    Get a single problem by ID
// @access  Public
router.get('/:id', getProblemById);

// @route   POST /api/problems
// @desc    Create a new problem
// @access  Private (Admin only)
router.post('/', createProblem);

module.exports = router;