const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    problemId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Problem',
        required: true,
    },
    language: {
        type: String,
        enum: ['cpp', 'java', 'python', 'c'], // Enhanced language support
        required: true,
    },
    code: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['Accepted', 'Wrong Answer', 'Time Limit Exceeded', 'Runtime Error', 'Compilation Error', 'Pending', 'Processing'],
        default: 'Pending',
    },
    output: {
        type: String,
    },
    executionTime: {
        type: Number, // in milliseconds
    },
    memoryUsed: {
        type: Number, // in kilobytes
    },
    testResults: [{
        testCase: Number,
        passed: Boolean,
        input: String,
        expected: String,
        actual: String,
        executionTime: Number
    }],
    score: {
        type: Number,
        default: 0
    },
    // Similarity Analysis Fields
    similarityScore: {
        type: Number,
        min: 0,
        max: 100,
        // Overall similarity percentage to reference solution
    },
    similarityBreakdown: {
        tokenSimilarity: {
            type: Number,
            min: 0,
            max: 100,
            // Token sequence matching score (30% weight)
        },
        structuralSimilarity: {
            type: Number,
            min: 0,
            max: 100,
            // Control flow and structure similarity (40% weight)
        },
        algorithmicSimilarity: {
            type: Number,
            min: 0,
            max: 100,
            // Algorithm approach similarity (30% weight)
        },
        details: {
            matchedPatterns: [String],
            missedPatterns: [String],
            codeComplexity: String,
            approachType: String
        }
    },
    codeAnalysis: {
        linesOfCode: Number,
        cyclomaticComplexity: Number,
        functionCount: Number,
        dataStructuresUsed: [String],
        algorithmPatterns: [String],
        codeQuality: {
            type: String,
            enum: ['Excellent', 'Good', 'Fair', 'Poor'],
        }
    },
    // Accuracy Percentage Field - Exact match percentage with reference solution
    accuracyPercentage: {
        type: Number,
        min: 0,
        max: 100,
        // Exact match percentage after normalizing whitespace and comments
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Submission', submissionSchema);