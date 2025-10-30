const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    difficulty: {
        type: String,
        enum: ['Easy', 'Medium', 'Hard'],
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    examples: [{
        input: String,
        output: String,
        explanation: String,
    }],
    testCases: [{
        input: String,
        output: String,
        expectedOutput: String,  // Support both 'output' and 'expectedOutput'
        hidden: {
            type: Boolean,
            default: false,
        },
        isHidden: {  // Support both 'hidden' and 'isHidden'
            type: Boolean,
            default: false,
        },
    }],
    topics: [{
        type: String,
        trim: true,
    }],
    tags: [{
        type: String,
        trim: true,
    }],
    constraints: [{
        type: String,
    }],
    referenceSolutions: [{
        language: String,
        code: String,
        timeComplexity: String,
        spaceComplexity: String,
        algorithmType: String,
    }],
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Problem', problemSchema);