const mongoose = require('mongoose');
const Problem = require('./models/Problem');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/codemaster';

async function seedFinalProblems() {
    try {
        await mongoose.connect(MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        
        console.log('Connected to MongoDB');
        
        // Clear existing problems first
        await Problem.deleteMany({});
        console.log('Cleared existing problems');
        
        // Add 15 more problems to reach 50+
        const finalProblems = [
            {
                title: "Maximum Subarray",
                difficulty: "Easy",
                description: "Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
                examples: [
                    {
                        input: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
                        output: "6",
                        explanation: "[4,-1,2,1] has the largest sum = 6."
                    }
                ],
                testCases: [
                    { input: "[-2,1,-3,4,-1,2,1,-5,4]", output: "6", hidden: false },
                    { input: "[1]", output: "1", hidden: false },
                    { input: "[5,4,-1,7,8]", output: "23", hidden: true }
                ],
                topics: ["Array", "Divide and Conquer", "Dynamic Programming"]
            },
            {
                title: "Spiral Matrix",
                difficulty: "Medium",
                description: "Given an m x n matrix, return all elements of the matrix in spiral order.",
                examples: [
                    {
                        input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
                        output: "[1,2,3,6,9,8,7,4,5]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[[1,2,3],[4,5,6],[7,8,9]]", output: "[1,2,3,6,9,8,7,4,5]", hidden: false },
                    { input: "[[1,2,3,4],[5,6,7,8],[9,10,11,12]]", output: "[1,2,3,4,8,12,11,10,9,5,6,7]", hidden: false },
                    { input: "[[1]]", output: "[1]", hidden: true }
                ],
                topics: ["Array", "Matrix", "Simulation"]
            },
            {
                title: "Can Jump",
                difficulty: "Medium",
                description: "You are given an integer array nums. You are initially positioned at the array's first index, and each element in the array represents your maximum jump length at that position. Return true if you can reach the last index, or false otherwise.",
                examples: [
                    {
                        input: "nums = [2,3,1,1,4]",
                        output: "true",
                        explanation: "Jump 1 step from index 0 to 1, then 3 steps to the last index."
                    }
                ],
                testCases: [
                    { input: "[2,3,1,1,4]", output: "true", hidden: false },
                    { input: "[3,2,1,0,4]", output: "false", hidden: false },
                    { input: "[0]", output: "true", hidden: true }
                ],
                topics: ["Array", "Dynamic Programming", "Greedy"]
            },
            {
                title: "Merge Intervals",
                difficulty: "Medium",
                description: "Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.",
                examples: [
                    {
                        input: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
                        output: "[[1,6],[8,10],[15,18]]",
                        explanation: "Since intervals [1,3] and [2,6] overlaps, merge them into [1,6]."
                    }
                ],
                testCases: [
                    { input: "[[1,3],[2,6],[8,10],[15,18]]", output: "[[1,6],[8,10],[15,18]]", hidden: false },
                    { input: "[[1,4],[4,5]]", output: "[[1,5]]", hidden: false },
                    { input: "[[1,4],[0,4]]", output: "[[0,4]]", hidden: true }
                ],
                topics: ["Array", "Sorting"]
            },
            {
                title: "Insert Interval",
                difficulty: "Medium",
                description: "You are given an array of non-overlapping intervals intervals where intervals[i] = [starti, endi] represent the start and the end of the ith interval and intervals is sorted in ascending order by starti. You are also given an interval newInterval = [start, end] that represents the start and end of another interval.",
                examples: [
                    {
                        input: "intervals = [[1,3],[6,9]], newInterval = [2,5]",
                        output: "[[1,5],[6,9]]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[[1,3],[6,9]]\n[2,5]", output: "[[1,5],[6,9]]", hidden: false },
                    { input: "[[1,2],[3,5],[6,7],[8,10],[12,16]]\n[4,8]", output: "[[1,2],[3,10],[12,16]]", hidden: false },
                    { input: "[]\n[5,7]", output: "[[5,7]]", hidden: true }
                ],
                topics: ["Array"]
            },
            {
                title: "Length of Last Word",
                difficulty: "Easy",
                description: "Given a string s consisting of some words separated by some number of spaces, return the length of the last word in the string.",
                examples: [
                    {
                        input: "s = \"Hello World\"",
                        output: "5",
                        explanation: "The last word is \"World\" with length 5."
                    }
                ],
                testCases: [
                    { input: "Hello World", output: "5", hidden: false },
                    { input: "   fly me   to   the moon  ", output: "4", hidden: false },
                    { input: "luffy is still joyboy", output: "6", hidden: true }
                ],
                topics: ["String"]
            },
            {
                title: "Spiral Matrix II",
                difficulty: "Medium",
                description: "Given a positive integer n, generate an n x n matrix filled with elements from 1 to n² in spiral order.",
                examples: [
                    {
                        input: "n = 3",
                        output: "[[1,2,3],[8,9,4],[7,6,5]]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "3", output: "[[1,2,3],[8,9,4],[7,6,5]]", hidden: false },
                    { input: "1", output: "[[1]]", hidden: false },
                    { input: "4", output: "[[1,2,3,4],[12,13,14,5],[11,16,15,6],[10,9,8,7]]", hidden: true }
                ],
                topics: ["Array", "Matrix", "Simulation"]
            },
            {
                title: "Permutation Sequence",
                difficulty: "Hard",
                description: "The set [1, 2, 3, ..., n] contains a total of n! unique permutations. By listing and labeling all of the permutations in order, we get the following sequence for n = 3: \"123\", \"132\", \"213\", \"231\", \"312\", \"321\". Given n and k, return the kth permutation sequence.",
                examples: [
                    {
                        input: "n = 3, k = 3",
                        output: "\"213\"",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "3\n3", output: "213", hidden: false },
                    { input: "4\n9", output: "2314", hidden: false },
                    { input: "3\n1", output: "123", hidden: true }
                ],
                topics: ["Math", "Recursion"]
            },
            {
                title: "Rotate List",
                difficulty: "Medium",
                description: "Given the head of a linked list, rotate the list to the right by k places.",
                examples: [
                    {
                        input: "head = [1,2,3,4,5], k = 2",
                        output: "[4,5,1,2,3]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[1,2,3,4,5]\n2", output: "[4,5,1,2,3]", hidden: false },
                    { input: "[0,1,2]\n4", output: "[2,0,1]", hidden: false },
                    { input: "[1]\n1", output: "[1]", hidden: true }
                ],
                topics: ["Linked List", "Two Pointers"]
            },
            {
                title: "Unique Paths",
                difficulty: "Medium",
                description: "A robot is located at the top-left corner of a m x n grid (marked 'Start' in the diagram below). The robot can only move either down or right at any point in time. The robot is trying to reach the bottom-right corner of the grid (marked 'Finish' in the diagram below). How many possible unique paths are there?",
                examples: [
                    {
                        input: "m = 3, n = 7",
                        output: "28",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "3\n7", output: "28", hidden: false },
                    { input: "3\n2", output: "3", hidden: false },
                    { input: "7\n3", output: "28", hidden: true }
                ],
                topics: ["Math", "Dynamic Programming", "Combinatorics"]
            },
            {
                title: "Unique Paths II",
                difficulty: "Medium",
                description: "A robot is located at the top-left corner of a m x n grid. The robot can only move either down or right at any point in time. The robot is trying to reach the bottom-right corner of the grid. Now consider if some obstacles are added to the grids. How many unique paths would there be?",
                examples: [
                    {
                        input: "obstacleGrid = [[0,0,0],[0,1,0],[0,0,0]]",
                        output: "2",
                        explanation: "There is one obstacle in the middle of the 3x3 grid above. There are two ways to reach the bottom-right corner."
                    }
                ],
                testCases: [
                    { input: "[[0,0,0],[0,1,0],[0,0,0]]", output: "2", hidden: false },
                    { input: "[[0,1],[0,0]]", output: "1", hidden: false },
                    { input: "[[1,0]]", output: "0", hidden: true }
                ],
                topics: ["Array", "Dynamic Programming", "Matrix"]
            },
            {
                title: "Minimum Path Sum",
                difficulty: "Medium",
                description: "Given a m x n grid filled with non-negative numbers, find a path from top left to bottom right, which minimizes the sum of all numbers along its path. Note: You can only move either down or right at any point in time.",
                examples: [
                    {
                        input: "grid = [[1,3,1],[1,5,1],[4,2,1]]",
                        output: "7",
                        explanation: "Because the path 1 → 3 → 1 → 1 → 1 minimizes the sum."
                    }
                ],
                testCases: [
                    { input: "[[1,3,1],[1,5,1],[4,2,1]]", output: "7", hidden: false },
                    { input: "[[1,2,3],[4,5,6]]", output: "12", hidden: false },
                    { input: "[[1,2],[1,1]]", output: "3", hidden: true }
                ],
                topics: ["Array", "Dynamic Programming", "Matrix"]
            },
            {
                title: "Plus One",
                difficulty: "Easy",
                description: "You are given a large integer represented as an integer array digits, where each digits[i] is the ith digit of the integer. The digits are ordered from most significant to least significant in left-to-right order. The large integer does not contain any leading zero, except the number 0 itself. Increment the large integer by one and return the resulting array of digits.",
                examples: [
                    {
                        input: "digits = [1,2,3]",
                        output: "[1,2,4]",
                        explanation: "The array represents the integer 123. Incrementing by one gives 123 + 1 = 124. Thus, the result should be [1,2,4]."
                    }
                ],
                testCases: [
                    { input: "[1,2,3]", output: "[1,2,4]", hidden: false },
                    { input: "[4,3,2,1]", output: "[4,3,2,2]", hidden: false },
                    { input: "[9]", output: "[1,0]", hidden: true }
                ],
                topics: ["Array", "Math"]
            },
            {
                title: "Add Binary",
                difficulty: "Easy",
                description: "Given two binary strings a and b, return their sum as a binary string.",
                examples: [
                    {
                        input: "a = \"11\", b = \"1\"",
                        output: "\"100\"",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "11\n1", output: "100", hidden: false },
                    { input: "1010\n1011", output: "10101", hidden: false },
                    { input: "0\n0", output: "0", hidden: true }
                ],
                topics: ["Math", "String", "Bit Manipulation", "Simulation"]
            },
            {
                title: "Text Justification",
                difficulty: "Hard",
                description: "Given an array of strings words and a width maxWidth, format the text such that each line has exactly maxWidth characters and is fully (left and right) justified.",
                examples: [
                    {
                        input: "words = [\"This\", \"is\", \"an\", \"example\", \"of\", \"text\", \"justification.\"], maxWidth = 16",
                        output: "[\"This    is    an\",\"example  of text\",\"justification.  \"]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[\"This\", \"is\", \"an\", \"example\", \"of\", \"text\", \"justification.\"]\n16", output: "[\"This    is    an\",\"example  of text\",\"justification.  \"]", hidden: false },
                    { input: "[\"What\",\"must\",\"be\",\"acknowledgment\",\"shall\",\"be\"]\n16", output: "[\"What   must   be\",\"acknowledgment  \",\"shall be        \"]", hidden: false },
                    { input: "[\"Science\",\"is\",\"what\",\"we\",\"understand\",\"well\",\"enough\",\"to\",\"explain\",\"to\",\"a\",\"computer.\",\"Art\",\"is\",\"everything\",\"else\",\"we\",\"do\"]\n20", output: "[\"Science  is  what we\",\"understand      well\",\"enough to explain to\",\"a  computer.  Art is\",\"everything  else  we\",\"do                  \"]", hidden: true }
                ],
                topics: ["Array", "String", "Simulation"]
            }
        ];
        
        // Insert the final batch of problems
        await Problem.insertMany(finalProblems);
        console.log(`Inserted ${finalProblems.length} final problems`);
        
        // Get total count
        const totalCount = await Problem.countDocuments();
        console.log(`Total problems in database: ${totalCount}`);
        
        console.log('Final problems seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding final problems:', error);
        process.exit(1);
    }
}

seedFinalProblems();
