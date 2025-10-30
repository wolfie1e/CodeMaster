const User = require('../models/User');
const Submission = require('../models/Submission');
const Problem = require('../models/Problem');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// @desc    Register a new user
// @route   POST /api/auth/register
const registerUser = async (req, res) => {
    const { username, email, password } = req.body;

    try {
        // Check if user already exists
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ msg: 'User already exists' });
        }

        // Create a new user instance
        user = new User({
            username,
            email,
            password,
        });

        // Hash the password
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        // Save the user to the database
        await user.save();

        // Create and sign a JSON Web Token
        const payload = {
            user: {
                id: user.id,
            },
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '1h' }, // Token expires in 1 hour
            (err, token) => {
                if (err) throw err;
                res.status(201).json({ token });
            }
        );

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Check if user exists
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ msg: 'Invalid credentials' });
        }

        // Compare the submitted password with the hashed password in the database
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid credentials' });
        }

        // Create and sign a JWT
        const payload = {
            user: {
                id: user.id,
            },
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '1h' },
            (err, token) => {
                if (err) throw err;
                res.json({ token });
            }
        );

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// @desc    Get user statistics
// @route   GET /api/auth/stats
// @access  Private
const getUserStats = async (req, res) => {
    try {
        const userId = req.user.id;

        // Get all user submissions
        const submissions = await Submission.find({ userId })
            .populate('problemId', 'title difficulty')
            .sort({ createdAt: -1 });

        // Calculate statistics
        const totalSubmissions = submissions.length;
        const acceptedSubmissions = submissions.filter(s => s.status === 'Accepted');
        const uniqueAcceptedProblems = [...new Set(acceptedSubmissions.map(s => s.problemId._id.toString()))];

        const totalSolved = uniqueAcceptedProblems.length;

        // Count by difficulty
        let easySolved = 0, mediumSolved = 0, hardSolved = 0;

        for (const problemId of uniqueAcceptedProblems) {
            const submission = acceptedSubmissions.find(s => s.problemId._id.toString() === problemId);
            if (submission && submission.problemId) {
                switch (submission.problemId.difficulty) {
                    case 'Easy': easySolved++; break;
                    case 'Medium': mediumSolved++; break;
                    case 'Hard': hardSolved++; break;
                }
            }
        }

        // Get recent submissions (last 10)
        const recentSubmissions = submissions.slice(0, 10).map(submission => ({
            id: submission._id,
            problemTitle: submission.problemId ? submission.problemId.title : 'Unknown Problem',
            difficulty: submission.problemId ? submission.problemId.difficulty : 'Unknown',
            status: submission.status,
            submittedAt: submission.createdAt,
            language: submission.language,
            executionTime: submission.executionTime
        }));

        const stats = {
            totalSolved,
            easySolved,
            mediumSolved,
            hardSolved,
            totalSubmissions,
            acceptedSubmissions: acceptedSubmissions.length,
            recentSubmissions
        };

        res.json(stats);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

module.exports = { registerUser, loginUser, getUserStats };