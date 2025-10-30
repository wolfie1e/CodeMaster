const ReferenceSolution = require('../models/ReferenceSolution');
const Problem = require('../models/Problem');

// @desc    Get reference solutions for a problem
// @route   GET /api/reference-solutions/problem/:problemId
// @access  Public (for educational purposes)
const getReferenceSolutionsByProblem = async (req, res) => {
    try {
        const { problemId } = req.params;
        const { language } = req.query;

        let query = { problemId };
        if (language) {
            query.language = language;
        }

        const referenceSolutions = await ReferenceSolution.find(query)
            .populate('problemId', 'title difficulty')
            .sort({ language: 1 });

        if (referenceSolutions.length === 0) {
            return res.status(404).json({ 
                msg: 'No reference solutions found for this problem' 
            });
        }

        res.json(referenceSolutions);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Get a specific reference solution
// @route   GET /api/reference-solutions/:id
// @access  Public
const getReferenceSolution = async (req, res) => {
    try {
        const referenceSolution = await ReferenceSolution.findById(req.params.id)
            .populate('problemId', 'title difficulty description');

        if (!referenceSolution) {
            return res.status(404).json({ msg: 'Reference solution not found' });
        }

        res.json(referenceSolution);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Get reference solution statistics
// @route   GET /api/reference-solutions/stats
// @access  Public
const getReferenceSolutionStats = async (req, res) => {
    try {
        const stats = await ReferenceSolution.getStats();
        
        if (stats.length === 0) {
            return res.json({
                totalSolutions: 0,
                languageBreakdown: [],
                algorithmTypes: [],
                avgLinesOfCode: 0
            });
        }

        res.json(stats[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Create a new reference solution (Admin only)
// @route   POST /api/reference-solutions
// @access  Private (Admin)
const createReferenceSolution = async (req, res) => {
    const {
        problemId,
        language,
        solutionCode,
        timeComplexity,
        spaceComplexity,
        algorithmType,
        keyDataStructures,
        description,
        keyInsights
    } = req.body;

    try {
        // Check if problem exists
        const problem = await Problem.findById(problemId);
        if (!problem) {
            return res.status(404).json({ msg: 'Problem not found' });
        }

        // Check if reference solution already exists for this problem and language
        const existingSolution = await ReferenceSolution.findOne({
            problemId,
            language
        });

        if (existingSolution) {
            return res.status(400).json({ 
                msg: 'Reference solution already exists for this problem and language' 
            });
        }

        // Calculate code metrics
        const linesOfCode = solutionCode.split('\n').length;
        const functionCount = (solutionCode.match(/def |function |class |int |void /g) || []).length;

        const referenceSolution = new ReferenceSolution({
            problemId,
            language,
            solutionCode,
            timeComplexity,
            spaceComplexity,
            algorithmType,
            keyDataStructures: keyDataStructures || [],
            description,
            keyInsights: keyInsights || [],
            difficulty: problem.difficulty,
            isOptimal: true,
            codeMetrics: {
                linesOfCode,
                functionCount
            }
        });

        const savedSolution = await referenceSolution.save();
        
        // Populate the problem details for response
        await savedSolution.populate('problemId', 'title difficulty');

        res.status(201).json(savedSolution);
    } catch (err) {
        console.error(err.message);
        if (err.code === 11000) {
            return res.status(400).json({ 
                msg: 'Reference solution already exists for this problem and language' 
            });
        }
        res.status(500).send('Server Error');
    }
};

// @desc    Update a reference solution (Admin only)
// @route   PUT /api/reference-solutions/:id
// @access  Private (Admin)
const updateReferenceSolution = async (req, res) => {
    try {
        const {
            solutionCode,
            timeComplexity,
            spaceComplexity,
            algorithmType,
            keyDataStructures,
            description,
            keyInsights,
            isOptimal
        } = req.body;

        const referenceSolution = await ReferenceSolution.findById(req.params.id);

        if (!referenceSolution) {
            return res.status(404).json({ msg: 'Reference solution not found' });
        }

        // Update fields if provided
        if (solutionCode !== undefined) {
            referenceSolution.solutionCode = solutionCode;
            // Recalculate code metrics
            referenceSolution.codeMetrics.linesOfCode = solutionCode.split('\n').length;
            referenceSolution.codeMetrics.functionCount = (solutionCode.match(/def |function |class |int |void /g) || []).length;
        }
        if (timeComplexity !== undefined) referenceSolution.timeComplexity = timeComplexity;
        if (spaceComplexity !== undefined) referenceSolution.spaceComplexity = spaceComplexity;
        if (algorithmType !== undefined) referenceSolution.algorithmType = algorithmType;
        if (keyDataStructures !== undefined) referenceSolution.keyDataStructures = keyDataStructures;
        if (description !== undefined) referenceSolution.description = description;
        if (keyInsights !== undefined) referenceSolution.keyInsights = keyInsights;
        if (isOptimal !== undefined) referenceSolution.isOptimal = isOptimal;

        const updatedSolution = await referenceSolution.save();
        await updatedSolution.populate('problemId', 'title difficulty');

        res.json(updatedSolution);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Delete a reference solution (Admin only)
// @route   DELETE /api/reference-solutions/:id
// @access  Private (Admin)
const deleteReferenceSolution = async (req, res) => {
    try {
        const referenceSolution = await ReferenceSolution.findById(req.params.id);

        if (!referenceSolution) {
            return res.status(404).json({ msg: 'Reference solution not found' });
        }

        await ReferenceSolution.findByIdAndDelete(req.params.id);

        res.json({ msg: 'Reference solution deleted successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Get algorithm types and data structures for filtering
// @route   GET /api/reference-solutions/metadata
// @access  Public
const getMetadata = async (req, res) => {
    try {
        const algorithmTypes = await ReferenceSolution.distinct('algorithmType');
        const dataStructures = await ReferenceSolution.distinct('keyDataStructures');
        const languages = await ReferenceSolution.distinct('language');
        const difficulties = await ReferenceSolution.distinct('difficulty');

        res.json({
            algorithmTypes: algorithmTypes.sort(),
            dataStructures: [...new Set(dataStructures.flat())].sort(),
            languages: languages.sort(),
            difficulties: difficulties.sort()
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

module.exports = {
    getReferenceSolutionsByProblem,
    getReferenceSolution,
    getReferenceSolutionStats,
    createReferenceSolution,
    updateReferenceSolution,
    deleteReferenceSolution,
    getMetadata
};
