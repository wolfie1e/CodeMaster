const express = require('express');
const router = express.Router();
const {
    getReferenceSolutionsByProblem,
    getReferenceSolution,
    getReferenceSolutionStats,
    createReferenceSolution,
    updateReferenceSolution,
    deleteReferenceSolution,
    getMetadata
} = require('../controllers/referenceSolutionController');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/reference-solutions/problem/:problemId
// @desc    Get reference solutions for a specific problem
// @access  Public
router.get('/problem/:problemId', getReferenceSolutionsByProblem);

// @route   GET /api/reference-solutions/stats
// @desc    Get reference solution statistics
// @access  Public
router.get('/stats', getReferenceSolutionStats);

// @route   GET /api/reference-solutions/metadata
// @desc    Get metadata for filtering (algorithm types, data structures, etc.)
// @access  Public
router.get('/metadata', getMetadata);

// @route   GET /api/reference-solutions/:id
// @desc    Get a specific reference solution by ID
// @access  Public
router.get('/:id', getReferenceSolution);

// @route   POST /api/reference-solutions
// @desc    Create a new reference solution (Admin only)
// @access  Private (Admin)
router.post('/', protect, createReferenceSolution);

// @route   PUT /api/reference-solutions/:id
// @desc    Update a reference solution (Admin only)
// @access  Private (Admin)
router.put('/:id', protect, updateReferenceSolution);

// @route   DELETE /api/reference-solutions/:id
// @desc    Delete a reference solution (Admin only)
// @access  Private (Admin)
router.delete('/:id', protect, deleteReferenceSolution);

module.exports = router;
