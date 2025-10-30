const mongoose = require('mongoose');
const Problem = require('./models/Problem');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/codemaster';

const additionalProblems = [
    {
        title: "Substring with Concatenation of All Words",
        difficulty: "Hard",
        description: "You are given a string s and an array of strings words of the same length. Return all starting indices of substring(s) in s that is a concatenation of each word in words exactly once, in any order, and without any intervening characters.",
        examples: [
            {
                input: "s = \"barfoothefoobarman\", words = [\"foo\",\"bar\"]",
                output: "[0,9]",
                explanation: "Substrings starting at index 0 and 9 are \"barfoo\" and \"foobar\" respectively."
            }
        ],
        testCases: [
            { input: "barfoothefoobarman\n[\"foo\",\"bar\"]", output: "[0,9]", hidden: false },
            { input: "wordgoodgoodgoodbestword\n[\"word\",\"good\",\"best\",\"good\"]", output: "[]", hidden: false },
            { input: "barfoobar\n[\"foo\",\"bar\"]", output: "[0,3]", hidden: true }
        ],
        topics: ["Hash Table", "String", "Sliding Window"]
    },
    {
        title: "Next Permutation",
        difficulty: "Medium",
        description: "Implement next permutation, which rearranges numbers into the lexicographically next greater permutation of numbers. If such an arrangement is not possible, it must rearrange it as the lowest possible order (i.e., sorted in ascending order).",
        examples: [
            {
                input: "nums = [1,2,3]",
                output: "[1,3,2]",
                explanation: ""
            }
        ],
        testCases: [
            { input: "[1,2,3]", output: "[1,3,2]", hidden: false },
            { input: "[3,2,1]", output: "[1,2,3]", hidden: false },
            { input: "[1,1,5]", output: "[1,5,1]", hidden: true }
        ],
        topics: ["Array", "Two Pointers"]
    },
    {
        title: "Longest Valid Parentheses",
        difficulty: "Hard",
        description: "Given a string containing just the characters '(' and ')', find the length of the longest valid (well-formed) parentheses substring.",
        examples: [
            {
                input: "s = \"((()\"",
                output: "2",
                explanation: "The longest valid parentheses substring is \"()\"."
            }
        ],
        testCases: [
            { input: "(()", output: "2", hidden: false },
            { input: ")()())", output: "4", hidden: false },
            { input: "", output: "0", hidden: true }
        ],
        topics: ["String", "Dynamic Programming", "Stack"]
    },
    {
        title: "Search in Rotated Sorted Array",
        difficulty: "Medium",
        description: "There is an integer array nums sorted in ascending order (with distinct values). Prior to being passed to your function, nums is possibly rotated at an unknown pivot index k. Given the array nums after the possible rotation and an integer target, return the index of target if it is in nums, or -1 if it is not in nums.",
        examples: [
            {
                input: "nums = [4,5,6,7,0,1,2], target = 0",
                output: "4",
                explanation: ""
            }
        ],
        testCases: [
            { input: "[4,5,6,7,0,1,2]\n0", output: "4", hidden: false },
            { input: "[4,5,6,7,0,1,2]\n3", output: "-1", hidden: false },
            { input: "[1]\n0", output: "-1", hidden: true }
        ],
        topics: ["Array", "Binary Search"]
    },
    {
        title: "Find First and Last Position of Element in Sorted Array",
        difficulty: "Medium",
        description: "Given an array of integers nums sorted in non-decreasing order, find the starting and ending position of a given target value. If target is not found in the array, return [-1, -1].",
        examples: [
            {
                input: "nums = [5,7,7,8,8,10], target = 8",
                output: "[3,4]",
                explanation: ""
            }
        ],
        testCases: [
            { input: "[5,7,7,8,8,10]\n8", output: "[3,4]", hidden: false },
            { input: "[5,7,7,8,8,10]\n6", output: "[-1,-1]", hidden: false },
            { input: "[]\n0", output: "[-1,-1]", hidden: true }
        ],
        topics: ["Array", "Binary Search"]
    },
    {
        title: "Search Insert Position",
        difficulty: "Easy",
        description: "Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.",
        examples: [
            {
                input: "nums = [1,3,5,6], target = 5",
                output: "2",
                explanation: ""
            }
        ],
        testCases: [
            { input: "[1,3,5,6]\n5", output: "2", hidden: false },
            { input: "[1,3,5,6]\n2", output: "1", hidden: false },
            { input: "[1,3,5,6]\n7", output: "4", hidden: true }
        ],
        topics: ["Array", "Binary Search"]
    },
    {
        title: "Valid Sudoku",
        difficulty: "Medium",
        description: "Determine if a 9 x 9 Sudoku board is valid. Only the filled cells need to be validated according to the following rules: Each row must contain the digits 1-9 without repetition, Each column must contain the digits 1-9 without repetition, Each of the nine 3 x 3 sub-boxes of the grid must contain the digits 1-9 without repetition.",
        examples: [
            {
                input: "board = [[\"5\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"],[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"],[\".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"],[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"],[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"],[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"],[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"],[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"],[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]",
                output: "true",
                explanation: ""
            }
        ],
        testCases: [
            { input: "[[\"5\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"],[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"],[\".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"],[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"],[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"],[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"],[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"],[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"],[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]", output: "true", hidden: false },
            { input: "[[\"8\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"],[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"],[\".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"],[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"],[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"],[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"],[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"],[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"],[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]", output: "false", hidden: false },
            { input: "[[\".\",\".\",\".\",\".\",\"5\",\".\",\".\",\"1\",\".\"],[\".\",\"4\",\".\",\"3\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\"3\",\".\",\".\",\"1\"],[\"8\",\".\",\".\",\".\",\".\",\".\",\"2\",\".\",\".\"],[\".\",\".\",\"2\",\".\",\"7\",\".\",\".\",\".\",\".\"],[\".\",\"1\",\"5\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\"],[\".\",\"2\",\".\",\"9\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\"4\",\".\",\".\",\".\",\".\",\".\",\".\"]]", output: "false", hidden: true }
        ],
        topics: ["Array", "Hash Table", "Matrix"]
    },
    {
        title: "Sudoku Solver",
        difficulty: "Hard",
        description: "Write a program to solve a Sudoku puzzle by filling the empty cells. A sudoku solution must satisfy all of the following rules: Each of the digits 1-9 must occur exactly once in each row, Each of the digits 1-9 must occur exactly once in each column, Each of the digits 1-9 must occur exactly once in each of the 9 3x3 sub-boxes of the grid.",
        examples: [
            {
                input: "board = [[\"5\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"],[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"],[\".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"],[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"],[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"],[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"],[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"],[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"],[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]",
                output: "[[\"5\",\"3\",\"4\",\"6\",\"7\",\"8\",\"9\",\"1\",\"2\"],[\"6\",\"7\",\"2\",\"1\",\"9\",\"5\",\"3\",\"4\",\"8\"],[\"1\",\"9\",\"8\",\"3\",\"4\",\"2\",\"5\",\"6\",\"7\"],[\"8\",\"5\",\"9\",\"7\",\"6\",\"1\",\"4\",\"2\",\"3\"],[\"4\",\"2\",\"6\",\"8\",\"5\",\"3\",\"7\",\"9\",\"1\"],[\"7\",\"1\",\"3\",\"9\",\"2\",\"4\",\"8\",\"5\",\"6\"],[\"9\",\"6\",\"1\",\"5\",\"3\",\"7\",\"2\",\"8\",\"4\"],[\"2\",\"8\",\"7\",\"4\",\"1\",\"9\",\"6\",\"3\",\"5\"],[\"3\",\"4\",\"5\",\"2\",\"8\",\"6\",\"1\",\"7\",\"9\"]]",
                explanation: "The above is the only valid solution."
            }
        ],
        testCases: [
            { input: "[[\"5\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"],[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"],[\".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"],[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"],[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"],[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"],[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"],[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"],[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]", output: "[[\"5\",\"3\",\"4\",\"6\",\"7\",\"8\",\"9\",\"1\",\"2\"],[\"6\",\"7\",\"2\",\"1\",\"9\",\"5\",\"3\",\"4\",\"8\"],[\"1\",\"9\",\"8\",\"3\",\"4\",\"2\",\"5\",\"6\",\"7\"],[\"8\",\"5\",\"9\",\"7\",\"6\",\"1\",\"4\",\"2\",\"3\"],[\"4\",\"2\",\"6\",\"8\",\"5\",\"3\",\"7\",\"9\",\"1\"],[\"7\",\"1\",\"3\",\"9\",\"2\",\"4\",\"8\",\"5\",\"6\"],[\"9\",\"6\",\"1\",\"5\",\"3\",\"7\",\"2\",\"8\",\"4\"],[\"2\",\"8\",\"7\",\"4\",\"1\",\"9\",\"6\",\"3\",\"5\"],[\"3\",\"4\",\"5\",\"2\",\"8\",\"6\",\"1\",\"7\",\"9\"]]", hidden: false }
        ],
        topics: ["Array", "Backtracking", "Matrix"]
    },
    {
        title: "Count and Say",
        difficulty: "Medium",
        description: "The count-and-say sequence is a sequence of digit strings defined by the recursive formula: countAndSay(1) = \"1\", countAndSay(n) is the way you would \"say\" the digit string from countAndSay(n-1), which is then converted into a different digit string.",
        examples: [
            {
                input: "n = 1",
                output: "\"1\"",
                explanation: ""
            }
        ],
        testCases: [
            { input: "1", output: "1", hidden: false },
            { input: "4", output: "1211", hidden: false },
            { input: "5", output: "111221", hidden: true }
        ],
        topics: ["String"]
    },
    {
        title: "Combination Sum",
        difficulty: "Medium",
        description: "Given an array of distinct integers candidates and a target integer target, return a list of all unique combinations of candidates where the chosen numbers sum to target. You may choose the same number from candidates an unlimited number of times.",
        examples: [
            {
                input: "candidates = [2,3,6,7], target = 7",
                output: "[[2,2,3],[7]]",
                explanation: "2 and 3 are candidates, and 2 + 2 + 3 = 7. Note that 2 can be used multiple times. 7 is a candidate, and 7 = 7. These are the only two combinations."
            }
        ],
        testCases: [
            { input: "[2,3,6,7]\n7", output: "[[2,2,3],[7]]", hidden: false },
            { input: "[2,3,5]\n8", output: "[[2,2,2,2],[2,3,3],[3,5]]", hidden: false },
            { input: "[2]\n1", output: "[]", hidden: true }
        ],
        topics: ["Array", "Backtracking"]
    },
    {
        title: "Combination Sum II",
        difficulty: "Medium",
        description: "Given a collection of candidate numbers (candidates) and a target number (target), find all unique combinations in candidates where the candidate numbers sum to target. Each number in candidates may only be used once in the combination.",
        examples: [
            {
                input: "candidates = [10,1,2,7,6,1,5], target = 8",
                output: "[[1,1,6],[1,2,5],[1,7],[2,6]]",
                explanation: ""
            }
        ],
        testCases: [
            { input: "[10,1,2,7,6,1,5]\n8", output: "[[1,1,6],[1,2,5],[1,7],[2,6]]", hidden: false },
            { input: "[2,5,2,1,2]\n5", output: "[[1,2,2],[5]]", hidden: false },
            { input: "[1]\n1", output: "[[1]]", hidden: true }
        ],
        topics: ["Array", "Backtracking"]
    },
    {
        title: "First Missing Positive",
        difficulty: "Hard",
        description: "Given an unsorted integer array nums, return the smallest missing positive integer. You must implement an algorithm that runs in O(n) time and uses constant extra space.",
        examples: [
            {
                input: "nums = [1,2,0]",
                output: "3",
                explanation: ""
            }
        ],
        testCases: [
            { input: "[1,2,0]", output: "3", hidden: false },
            { input: "[3,4,-1,1]", output: "2", hidden: false },
            { input: "[7,8,9,11,12]", output: "1", hidden: true }
        ],
        topics: ["Array", "Hash Table"]
    },
    {
        title: "Trapping Rain Water",
        difficulty: "Hard",
        description: "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
        examples: [
            {
                input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
                output: "6",
                explanation: "The above elevation map (black section) is represented by array [0,1,0,2,1,0,1,3,2,1,2,1]. In this case, 6 units of rain water (blue section) are being trapped."
            }
        ],
        testCases: [
            { input: "[0,1,0,2,1,0,1,3,2,1,2,1]", output: "6", hidden: false },
            { input: "[4,2,0,3,2,5]", output: "9", hidden: false },
            { input: "[3,0,2,0,4]", output: "7", hidden: true }
        ],
        topics: ["Array", "Two Pointers", "Dynamic Programming", "Stack", "Monotonic Stack"]
    },
    {
        title: "Multiply Strings",
        difficulty: "Medium",
        description: "Given two non-negative integers num1 and num2 represented as strings, return the product of num1 and num2, also represented as a string. Note: You must not use any built-in BigInteger library or convert the inputs to integer directly.",
        examples: [
            {
                input: "num1 = \"2\", num2 = \"3\"",
                output: "\"6\"",
                explanation: ""
            }
        ],
        testCases: [
            { input: "2\n3", output: "6", hidden: false },
            { input: "123\n456", output: "56088", hidden: false },
            { input: "0\n0", output: "0", hidden: true }
        ],
        topics: ["Math", "String", "Simulation"]
    },
    {
        title: "Wildcard Matching",
        difficulty: "Hard",
        description: "Given an input string (s) and a pattern (p), implement wildcard pattern matching with support for '?' and '*' where '?' matches any single character and '*' matches any sequence of characters (including the empty sequence).",
        examples: [
            {
                input: "s = \"aa\", p = \"a\"",
                output: "false",
                explanation: "\"a\" does not match the entire string \"aa\"."
            }
        ],
        testCases: [
            { input: "aa\na", output: "false", hidden: false },
            { input: "aa\n*", output: "true", hidden: false },
            { input: "cb\n?a", output: "false", hidden: true }
        ],
        topics: ["String", "Dynamic Programming", "Greedy", "Recursion"]
    },
    {
        title: "Jump Game",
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
        title: "Jump Game II",
        difficulty: "Medium",
        description: "Given an array of non-negative integers nums, you are initially positioned at the first index of the array. Each element in the array represents your maximum jump length at that position. Your goal is to reach the last index in the minimum number of jumps.",
        examples: [
            {
                input: "nums = [2,3,1,1,4]",
                output: "2",
                explanation: "The minimum number of jumps to reach the last index is 2. Jump 1 step from index 0 to 1, then 3 steps to the last index."
            }
        ],
        testCases: [
            { input: "[2,3,1,1,4]", output: "2", hidden: false },
            { input: "[2,3,0,1,4]", output: "2", hidden: false },
            { input: "[1,2,3]", output: "2", hidden: true }
        ],
        topics: ["Array", "Dynamic Programming", "Greedy"]
    },
    {
        title: "Permutations",
        difficulty: "Medium",
        description: "Given an array nums of distinct integers, return all the possible permutations. You can return the answer in any order.",
        examples: [
            {
                input: "nums = [1,2,3]",
                output: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
                explanation: ""
            }
        ],
        testCases: [
            { input: "[1,2,3]", output: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]", hidden: false },
            { input: "[0,1]", output: "[[0,1],[1,0]]", hidden: false },
            { input: "[1]", output: "[[1]]", hidden: true }
        ],
        topics: ["Array", "Backtracking"]
    },
    {
        title: "Permutations II",
        difficulty: "Medium",
        description: "Given a collection of numbers, nums, that might contain duplicates, return all possible unique permutations in any order.",
        examples: [
            {
                input: "nums = [1,1,2]",
                output: "[[1,1,2],[1,2,1],[2,1,1]]",
                explanation: ""
            }
        ],
        testCases: [
            { input: "[1,1,2]", output: "[[1,1,2],[1,2,1],[2,1,1]]", hidden: false },
            { input: "[1,2,3]", output: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]", hidden: false },
            { input: "[1,2,1,1]", output: "[[1,1,1,2],[1,1,2,1],[1,2,1,1],[2,1,1,1]]", hidden: true }
        ],
        topics: ["Array", "Backtracking"]
    },
    {
        title: "Rotate Image",
        difficulty: "Medium",
        description: "You are given an n x n 2D matrix representing an image, rotate the image by 90 degrees (clockwise). You have to rotate the image in-place, which means you have to modify the input 2D matrix directly.",
        examples: [
            {
                input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
                output: "[[7,4,1],[8,5,2],[9,6,3]]",
                explanation: ""
            }
        ],
        testCases: [
            { input: "[[1,2,3],[4,5,6],[7,8,9]]", output: "[[7,4,1],[8,5,2],[9,6,3]]", hidden: false },
            { input: "[[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]", output: "[[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]", hidden: false },
            { input: "[[1]]", output: "[[1]]", hidden: true }
        ],
        topics: ["Array", "Math", "Matrix"]
    },
    {
        title: "Group Anagrams",
        difficulty: "Medium",
        description: "Given an array of strings strs, group the anagrams together. You can return the answer in any order. An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.",
        examples: [
            {
                input: "strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]",
                output: "[[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]",
                explanation: ""
            }
        ],
        testCases: [
            { input: "[\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]", output: "[[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]", hidden: false },
            { input: "[\"\"]", output: "[[\"\"]]", hidden: false },
            { input: "[\"a\"]", output: "[[\"a\"]]", hidden: true }
        ],
        topics: ["Array", "Hash Table", "String", "Sorting"]
    },
    {
        title: "Pow(x, n)",
        difficulty: "Medium",
        description: "Implement pow(x, n), which calculates x raised to the power n (i.e., x^n).",
        examples: [
            {
                input: "x = 2.00000, n = 10",
                output: "1024.00000",
                explanation: ""
            }
        ],
        testCases: [
            { input: "2.00000\n10", output: "1024.00000", hidden: false },
            { input: "2.10000\n3", output: "9.26100", hidden: false },
            { input: "2.00000\n-2", output: "0.25000", hidden: true }
        ],
        topics: ["Math", "Recursion"]
    },
    {
        title: "N-Queens",
        difficulty: "Hard",
        description: "The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other. Given an integer n, return all distinct solutions to the n-queens puzzle.",
        examples: [
            {
                input: "n = 4",
                output: "[[\".Q..\",\"...Q\",\"Q...\",\"..Q.\"],\"..Q.\",\"Q...\",\"...Q\",\".Q..\"]]",
                explanation: "There exist two distinct solutions to the 4-queens puzzle."
            }
        ],
        testCases: [
            { input: "4", output: "[[\".Q..\",\"...Q\",\"Q...\",\"..Q.\"],\"..Q.\",\"Q...\",\"...Q\",\".Q..\"]]", hidden: false },
            { input: "1", output: "[[\"Q\"]]", hidden: false },
            { input: "8", output: "92", hidden: true }
        ],
        topics: ["Array", "Backtracking"]
    }
];

async function seedAdditionalProblems() {
    try {
        await mongoose.connect(MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log('Connected to MongoDB');

        // Clear existing problems first
        await Problem.deleteMany({});
        console.log('Cleared existing problems');

        // Insert all problems (original + additional)
        const allProblems = [...require('./seedProblems').sampleProblems, ...additionalProblems];
        await Problem.insertMany(allProblems);
        console.log(`Inserted ${allProblems.length} total problems`);

        // Get total count
        const totalCount = await Problem.countDocuments();
        console.log(`Total problems in database: ${totalCount}`);

        console.log('All problems seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding problems:', error);
        process.exit(1);
    }
}

async function seedAdditionalProblems() {
    try {
        await mongoose.connect(MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        
        console.log('Connected to MongoDB');
        
        // Insert additional problems
        await Problem.insertMany(additionalProblems);
        console.log(`Inserted ${additionalProblems.length} additional problems`);
        
        // Get total count
        const totalCount = await Problem.countDocuments();
        console.log(`Total problems in database: ${totalCount}`);
        
        console.log('Additional problems seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding additional problems:', error);
        process.exit(1);
    }
}

seedAdditionalProblems();
