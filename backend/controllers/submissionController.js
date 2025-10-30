const amqp = require('amqplib');
const Submission = require('../models/Submission');
const { v4: uuidv4 } = require('uuid');

// @desc    Submit code for judging
// @route   POST /api/submissions
// @access  Private
const createSubmission = async (req, res) => {
    const { problemId, language, code } = req.body;
    const userId = req.user.id; // Get user ID from the authenticated request

    try {
        // Create a new submission in the database with a 'Pending' status
        const newSubmission = new Submission({
            userId,
            problemId,
            language,
            code,
            status: 'Pending',
        });

        const submission = await newSubmission.save();

        // Get Socket.IO instance from app
        const io = req.app.get('io');

        // Emit submission received event
        io.to(`submission-${submission._id}`).emit('submission-update', {
            submissionId: submission._id,
            status: 'Pending',
            message: 'Submission received and queued for processing'
        });

        // Connect to RabbitMQ
        const connection = await amqp.connect(process.env.RABBITMQ_URL);
        const channel = await connection.createChannel();
        const queueName = 'submission_queue';

        await channel.assertQueue(queueName, { durable: true });

        // Create a job for the judge worker
        const submissionJob = {
            submissionId: submission._id,
            problemId,
            language,
            code,
        };

        // Publish the job to the queue
        channel.sendToQueue(queueName, Buffer.from(JSON.stringify(submissionJob)), {
            persistent: true,
        });

        console.log(`Submission ${submission._id} sent to queue`);

        // Close the connection
        setTimeout(() => {
            connection.close();
        }, 500);

        res.status(202).json({
            msg: 'Submission received and sent for judging',
            submissionId: submission._id,
            status: 'Pending'
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Get submission status
// @route   GET /api/submissions/:id
// @access  Private
const getSubmission = async (req, res) => {
    try {
        const submission = await Submission.findById(req.params.id)
            .populate('problemId', 'title')
            .populate('userId', 'username');

        if (!submission) {
            return res.status(404).json({ msg: 'Submission not found' });
        }

        // Check if user owns this submission or is admin
        if (submission.userId._id.toString() !== req.user.id) {
            return res.status(403).json({ msg: 'Access denied' });
        }

        res.json(submission);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Get user's submissions
// @route   GET /api/submissions/user/:userId
// @access  Private
const getUserSubmissions = async (req, res) => {
    try {
        const { page = 1, limit = 10 } = req.query;
        const userId = req.params.userId;

        // Check if user is requesting their own submissions
        if (userId !== req.user.id) {
            return res.status(403).json({ msg: 'Access denied' });
        }

        const submissions = await Submission.find({ userId })
            .populate('problemId', 'title difficulty')
            .sort({ createdAt: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit);

        const total = await Submission.countDocuments({ userId });

        res.json({
            submissions,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            total
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

module.exports = { createSubmission, getSubmission, getUserSubmissions };