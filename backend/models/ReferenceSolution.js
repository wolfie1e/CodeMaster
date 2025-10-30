const mongoose = require('mongoose');

const referenceSolutionSchema = new mongoose.Schema({
    problemId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Problem',
        required: true,
    },
    language: {
        type: String,
        enum: ['python', 'java', 'cpp', 'c'],
        required: true,
    },
    solutionCode: {
        type: String,
        required: true,
    },
    timeComplexity: {
        type: String,
        required: true,
        // Examples: "O(n)", "O(n log n)", "O(n^2)", "O(1)"
    },
    spaceComplexity: {
        type: String,
        required: true,
        // Examples: "O(1)", "O(n)", "O(log n)"
    },
    algorithmType: {
        type: String,
        enum: [
            'brute_force',
            'two_pointers',
            'sliding_window',
            'binary_search',
            'depth_first_search',
            'breadth_first_search',
            'dynamic_programming',
            'greedy',
            'divide_and_conquer',
            'backtracking',
            'graph_traversal',
            'tree_traversal',
            'sorting',
            'hashing',
            'stack',
            'queue',
            'heap',
            'trie',
            'union_find',
            'bit_manipulation',
            'math',
            'string_processing',
            'array_manipulation',
            'linked_list',
            'other'
        ],
        required: true,
    },
    keyDataStructures: [{
        type: String,
        enum: [
            'array',
            'string',
            'linked_list',
            'stack',
            'queue',
            'heap',
            'hash_table',
            'hash_set',
            'binary_tree',
            'binary_search_tree',
            'trie',
            'graph',
            'matrix',
            'deque',
            'priority_queue',
            'set',
            'map',
            'vector',
            'list'
        ]
    }],
    description: {
        type: String,
        required: true,
        // Brief explanation of the approach
    },
    keyInsights: [{
        type: String,
        // Important insights or tricks used in the solution
    }],
    isOptimal: {
        type: Boolean,
        default: true,
        // Whether this is the most optimal solution for this problem
    },
    difficulty: {
        type: String,
        enum: ['Easy', 'Medium', 'Hard'],
        required: true,
    },
    executionStats: {
        averageTime: {
            type: Number, // in milliseconds
        },
        memoryUsage: {
            type: Number, // in KB
        },
        testCasesPassed: {
            type: Number,
        },
        totalTestCases: {
            type: Number,
        }
    },
    codeMetrics: {
        linesOfCode: {
            type: Number,
        },
        cyclomaticComplexity: {
            type: Number,
        },
        functionCount: {
            type: Number,
        }
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
    createdBy: {
        type: String,
        default: 'system',
        // Could be 'system', 'admin', or specific user ID
    }
}, {
    timestamps: true,
    // Ensure unique combination of problemId and language
    indexes: [
        { problemId: 1, language: 1 },
        { algorithmType: 1 },
        { difficulty: 1 },
        { isOptimal: 1 }
    ]
});

// Compound index to ensure one reference solution per problem per language
referenceSolutionSchema.index({ problemId: 1, language: 1 }, { unique: true });

// Pre-save middleware to update the updatedAt field
referenceSolutionSchema.pre('save', function(next) {
    this.updatedAt = new Date();
    next();
});

// Instance method to get formatted complexity
referenceSolutionSchema.methods.getComplexityInfo = function() {
    return {
        time: this.timeComplexity,
        space: this.spaceComplexity,
        combined: `Time: ${this.timeComplexity}, Space: ${this.spaceComplexity}`
    };
};

// Static method to find reference solution for a specific problem and language
referenceSolutionSchema.statics.findByProblemAndLanguage = function(problemId, language) {
    return this.findOne({ problemId, language });
};

// Static method to get all reference solutions for a problem
referenceSolutionSchema.statics.findByProblem = function(problemId) {
    return this.find({ problemId }).sort({ language: 1 });
};

// Static method to get statistics
referenceSolutionSchema.statics.getStats = function() {
    return this.aggregate([
        {
            $group: {
                _id: null,
                totalSolutions: { $sum: 1 },
                languageBreakdown: {
                    $push: '$language'
                },
                algorithmTypes: {
                    $addToSet: '$algorithmType'
                },
                avgLinesOfCode: {
                    $avg: '$codeMetrics.linesOfCode'
                }
            }
        },
        {
            $project: {
                _id: 0,
                totalSolutions: 1,
                languageBreakdown: 1,
                algorithmTypes: 1,
                avgLinesOfCode: { $round: ['$avgLinesOfCode', 2] }
            }
        }
    ]);
};

module.exports = mongoose.model('ReferenceSolution', referenceSolutionSchema);
