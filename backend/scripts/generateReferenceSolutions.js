#!/usr/bin/env node

/**
 * Reference Solution Generator
 * 
 * This script generates optimal reference solutions for all problems in the database
 * across all supported languages (Python, Java, C++, C).
 */

const mongoose = require('mongoose');
const Problem = require('../models/Problem');
const ReferenceSolution = require('../models/ReferenceSolution');
require('dotenv').config();

// Connect to MongoDB
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/codemaster');
        console.log('✅ MongoDB connected for reference solution generation');
    } catch (err) {
        console.error('❌ MongoDB connection error:', err.message);
        process.exit(1);
    }
};

// Reference solution templates for common problem types
const solutionTemplates = {
    // Binary Tree Inorder Traversal
    'Binary Tree Inorder Traversal': {
        python: {
            code: `# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right

class Solution:
    def inorderTraversal(self, root):
        """
        Iterative inorder traversal using stack
        Time: O(n), Space: O(h) where h is height of tree
        """
        result = []
        stack = []
        current = root
        
        while stack or current:
            # Go to the leftmost node
            while current:
                stack.append(current)
                current = current.left
            
            # Current must be None here, so we backtrack
            current = stack.pop()
            result.append(current.val)
            
            # Visit the right subtree
            current = current.right
        
        return result`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(h)',
            algorithmType: 'stack',
            keyDataStructures: ['binary_tree', 'stack'],
            description: 'Iterative inorder traversal using explicit stack to simulate recursion'
        },
        java: {
            code: `import java.util.*;

/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    public List<Integer> inorderTraversal(TreeNode root) {
        List<Integer> result = new ArrayList<>();
        Stack<TreeNode> stack = new Stack<>();
        TreeNode current = root;
        
        while (!stack.isEmpty() || current != null) {
            // Go to the leftmost node
            while (current != null) {
                stack.push(current);
                current = current.left;
            }
            
            // Current is null, so we backtrack
            current = stack.pop();
            result.add(current.val);
            
            // Visit the right subtree
            current = current.right;
        }
        
        return result;
    }
}`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(h)',
            algorithmType: 'stack',
            keyDataStructures: ['binary_tree', 'stack'],
            description: 'Iterative inorder traversal using Stack data structure'
        },
        cpp: {
            code: `#include <vector>
#include <stack>
using namespace std;

/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    vector<int> inorderTraversal(TreeNode* root) {
        vector<int> result;
        stack<TreeNode*> stk;
        TreeNode* current = root;
        
        while (!stk.empty() || current != nullptr) {
            // Go to the leftmost node
            while (current != nullptr) {
                stk.push(current);
                current = current->left;
            }
            
            // Current is null, so we backtrack
            current = stk.top();
            stk.pop();
            result.push_back(current->val);
            
            // Visit the right subtree
            current = current->right;
        }
        
        return result;
    }
};`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(h)',
            algorithmType: 'stack',
            keyDataStructures: ['binary_tree', 'stack'],
            description: 'Iterative inorder traversal using STL stack'
        },
        c: {
            code: `#include <stdio.h>
#include <stdlib.h>

/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     struct TreeNode *left;
 *     struct TreeNode *right;
 * };
 */

/**
 * Note: The returned array must be malloced, assume caller calls free().
 */
int* inorderTraversal(struct TreeNode* root, int* returnSize) {
    *returnSize = 0;
    if (!root) return NULL;
    
    int* result = (int*)malloc(1000 * sizeof(int));
    struct TreeNode** stack = (struct TreeNode**)malloc(1000 * sizeof(struct TreeNode*));
    int stackTop = -1;
    
    struct TreeNode* current = root;
    
    while (stackTop >= 0 || current) {
        // Go to the leftmost node
        while (current) {
            stack[++stackTop] = current;
            current = current->left;
        }
        
        // Current is NULL, so we backtrack
        current = stack[stackTop--];
        result[(*returnSize)++] = current->val;
        
        // Visit the right subtree
        current = current->right;
    }
    
    free(stack);
    return result;
}`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(h)',
            algorithmType: 'stack',
            keyDataStructures: ['binary_tree', 'array'],
            description: 'Iterative inorder traversal using manual stack implementation'
        }
    },

    // Maximum Subarray (Kadane's Algorithm)
    'Maximum Subarray': {
        python: {
            code: `class Solution:
    def maxSubArray(self, nums):
        """
        Kadane's Algorithm for Maximum Subarray Problem
        Time: O(n), Space: O(1)
        """
        if not nums:
            return 0
        
        max_sum = current_sum = nums[0]
        
        for i in range(1, len(nums)):
            # Either extend the existing subarray or start a new one
            current_sum = max(nums[i], current_sum + nums[i])
            max_sum = max(max_sum, current_sum)
        
        return max_sum`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(1)',
            algorithmType: 'dynamic_programming',
            keyDataStructures: ['array'],
            description: "Kadane's algorithm for finding maximum sum contiguous subarray"
        },
        java: {
            code: `class Solution {
    public int maxSubArray(int[] nums) {
        if (nums.length == 0) return 0;
        
        int maxSum = nums[0];
        int currentSum = nums[0];
        
        for (int i = 1; i < nums.length; i++) {
            // Either extend the existing subarray or start a new one
            currentSum = Math.max(nums[i], currentSum + nums[i]);
            maxSum = Math.max(maxSum, currentSum);
        }
        
        return maxSum;
    }
}`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(1)',
            algorithmType: 'dynamic_programming',
            keyDataStructures: ['array'],
            description: "Kadane's algorithm implementation in Java"
        },
        cpp: {
            code: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        if (nums.empty()) return 0;
        
        int maxSum = nums[0];
        int currentSum = nums[0];
        
        for (int i = 1; i < nums.size(); i++) {
            // Either extend the existing subarray or start a new one
            currentSum = max(nums[i], currentSum + nums[i]);
            maxSum = max(maxSum, currentSum);
        }
        
        return maxSum;
    }
};`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(1)',
            algorithmType: 'dynamic_programming',
            keyDataStructures: ['vector'],
            description: "Kadane's algorithm using STL vector and algorithms"
        },
        c: {
            code: `#include <limits.h>

int maxSubArray(int* nums, int numsSize) {
    if (numsSize == 0) return 0;
    
    int maxSum = nums[0];
    int currentSum = nums[0];
    
    for (int i = 1; i < numsSize; i++) {
        // Either extend the existing subarray or start a new one
        currentSum = (nums[i] > currentSum + nums[i]) ? nums[i] : currentSum + nums[i];
        maxSum = (maxSum > currentSum) ? maxSum : currentSum;
    }
    
    return maxSum;
}`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(1)',
            algorithmType: 'dynamic_programming',
            keyDataStructures: ['array'],
            description: "Kadane's algorithm in C with manual max function"
        }
    }
};

// Generate reference solutions for all problems
const generateReferenceSolutions = async () => {
    try {
        console.log('🔄 Starting reference solution generation...');
        
        const problems = await Problem.find({});
        console.log(`📋 Found ${problems.length} problems to process`);
        
        let generatedCount = 0;
        let skippedCount = 0;
        
        for (const problem of problems) {
            console.log(`\n📝 Processing: ${problem.title}`);
            
            // Check if we have a template for this problem
            const template = solutionTemplates[problem.title];
            
            if (!template) {
                console.log(`⚠️  No template found for "${problem.title}" - skipping`);
                skippedCount++;
                continue;
            }
            
            // Generate solutions for each language
            for (const [language, solutionData] of Object.entries(template)) {
                try {
                    // Check if solution already exists
                    const existing = await ReferenceSolution.findOne({
                        problemId: problem._id,
                        language: language
                    });
                    
                    if (existing) {
                        console.log(`   ✅ ${language.toUpperCase()} solution already exists`);
                        continue;
                    }
                    
                    // Create new reference solution
                    const referenceSolution = new ReferenceSolution({
                        problemId: problem._id,
                        language: language,
                        solutionCode: solutionData.code,
                        timeComplexity: solutionData.timeComplexity,
                        spaceComplexity: solutionData.spaceComplexity,
                        algorithmType: solutionData.algorithmType,
                        keyDataStructures: solutionData.keyDataStructures,
                        description: solutionData.description,
                        difficulty: problem.difficulty,
                        isOptimal: true,
                        codeMetrics: {
                            linesOfCode: solutionData.code.split('\n').length,
                            functionCount: (solutionData.code.match(/def |function |class |int |void /g) || []).length
                        }
                    });
                    
                    await referenceSolution.save();
                    console.log(`   ✅ Generated ${language.toUpperCase()} solution`);
                    generatedCount++;
                    
                } catch (error) {
                    console.log(`   ❌ Error generating ${language.toUpperCase()} solution:`, error.message);
                }
            }
        }
        
        console.log(`\n🎉 Reference solution generation completed!`);
        console.log(`📊 Generated: ${generatedCount} solutions`);
        console.log(`⚠️  Skipped: ${skippedCount} problems (no templates)`);
        
        // Display statistics
        const stats = await ReferenceSolution.getStats();
        if (stats.length > 0) {
            console.log('\n📈 Database Statistics:');
            console.log(`   Total Solutions: ${stats[0].totalSolutions}`);
            console.log(`   Average Lines of Code: ${stats[0].avgLinesOfCode}`);
        }
        
    } catch (error) {
        console.error('❌ Error generating reference solutions:', error);
    }
};

// Main execution
const main = async () => {
    await connectDB();
    await generateReferenceSolutions();
    await mongoose.connection.close();
    console.log('✅ Database connection closed');
};

// Run the script
if (require.main === module) {
    main().catch(console.error);
}

module.exports = { generateReferenceSolutions, solutionTemplates };
