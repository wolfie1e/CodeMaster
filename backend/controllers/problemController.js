const Problem = require('../models/Problem');

// @desc    Get all problems
// @route   GET /api/problems
// @access  Public
const getProblems = async (req, res) => {
    try {
        // Find all problems and sort by creation date
        const problems = await Problem.find().sort({ createdAt: -1 });
        res.json(problems);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Get a single problem by ID
// @route   GET /api/problems/:id
// @access  Public
const getProblemById = async (req, res) => {
    try {
        const problem = await Problem.findById(req.params.id);

        if (!problem) {
            return res.status(404).json({ msg: 'Problem not found' });
        }

        res.json(problem);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Problem not found' });
        }
        res.status(500).send('Server Error');
    }
};

// @desc    Create a new problem
// @route   POST /api/problems
// @access  Private (Admin only)
const createProblem = async (req, res) => {
    // Note: In a real application, you would add middleware here
    // to check if the user has admin privileges.

    const { title, difficulty, description, examples, testCases, topics } = req.body;

    try {
        const newProblem = new Problem({
            title,
            difficulty,
            description,
            examples,
            testCases,
            topics
        });

        const problem = await newProblem.save();
        res.status(201).json(problem);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

module.exports = { getProblems, getProblemById, createProblem };