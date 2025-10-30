const mongoose = require('mongoose');
const Problem = require('./models/Problem');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/codemaster';

async function seedAllProblems() {
    try {
        await mongoose.connect(MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        
        console.log('Connected to MongoDB');
        
        // Add more problems to reach 50+
        const moreProblems = [
            {
                title: "Sqrt(x)",
                difficulty: "Easy",
                description: "Given a non-negative integer x, compute and return the square root of x. Since the return type is an integer, the decimal digits are truncated, and only the integer part of the result is returned.",
                examples: [
                    {
                        input: "x = 4",
                        output: "2",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "4", output: "2", hidden: false },
                    { input: "8", output: "2", hidden: false },
                    { input: "1", output: "1", hidden: true }
                ],
                topics: ["Math", "Binary Search"]
            },
            {
                title: "Climbing Stairs",
                difficulty: "Easy",
                description: "You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
                examples: [
                    {
                        input: "n = 2",
                        output: "2",
                        explanation: "There are two ways to climb to the top. 1. 1 step + 1 step 2. 2 steps"
                    }
                ],
                testCases: [
                    { input: "2", output: "2", hidden: false },
                    { input: "3", output: "3", hidden: false },
                    { input: "5", output: "8", hidden: true }
                ],
                topics: ["Math", "Dynamic Programming", "Memoization"]
            },
            {
                title: "Simplify Path",
                difficulty: "Medium",
                description: "Given a string path, which is an absolute path (starting with a slash '/') to a file or directory in a Unix-style file system, convert it to the simplified canonical path.",
                examples: [
                    {
                        input: "path = \"/home/\"",
                        output: "\"/home\"",
                        explanation: "Note that there is no trailing slash after the last directory name."
                    }
                ],
                testCases: [
                    { input: "/home/", output: "/home", hidden: false },
                    { input: "/../", output: "/", hidden: false },
                    { input: "/home//foo/", output: "/home/foo", hidden: true }
                ],
                topics: ["String", "Stack"]
            },
            {
                title: "Edit Distance",
                difficulty: "Hard",
                description: "Given two strings word1 and word2, return the minimum number of operations required to convert word1 to word2. You have the following three operations permitted on a word: Insert a character, Delete a character, Replace a character.",
                examples: [
                    {
                        input: "word1 = \"horse\", word2 = \"ros\"",
                        output: "3",
                        explanation: "horse -> rorse (replace 'h' with 'r'), rorse -> rose (remove 'r'), rose -> ros (remove 'e')"
                    }
                ],
                testCases: [
                    { input: "horse\nros", output: "3", hidden: false },
                    { input: "intention\nexecution", output: "5", hidden: false },
                    { input: "abc\nabc", output: "0", hidden: true }
                ],
                topics: ["String", "Dynamic Programming"]
            },
            {
                title: "Set Matrix Zeroes",
                difficulty: "Medium",
                description: "Given an m x n integer matrix matrix, if an element is 0, set its entire row and column to 0's, and return the matrix. You must do it in place.",
                examples: [
                    {
                        input: "matrix = [[1,1,1],[1,0,1],[1,1,1]]",
                        output: "[[1,0,1],[0,0,0],[1,0,1]]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[[1,1,1],[1,0,1],[1,1,1]]", output: "[[1,0,1],[0,0,0],[1,0,1]]", hidden: false },
                    { input: "[[0,1,2,0],[3,4,5,2],[1,3,1,5]]", output: "[[0,0,0,0],[0,4,5,0],[0,3,1,0]]", hidden: false },
                    { input: "[[1,2,3,4],[5,0,7,8],[0,10,11,12]]", output: "[[0,0,3,4],[0,0,0,0],[0,0,0,0]]", hidden: true }
                ],
                topics: ["Array", "Hash Table", "Matrix"]
            },
            {
                title: "Search a 2D Matrix",
                difficulty: "Medium",
                description: "Write an efficient algorithm that searches for a value in an m x n matrix. This matrix has the following properties: Integers in each row are sorted from left to right. The first integer of each row is greater than the last integer of the previous row.",
                examples: [
                    {
                        input: "matrix = [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]], target = 5",
                        output: "true",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]]\n5", output: "true", hidden: false },
                    { input: "[[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]]\n20", output: "false", hidden: false },
                    { input: "[[1]]\n1", output: "true", hidden: true }
                ],
                topics: ["Array", "Binary Search", "Matrix"]
            },
            {
                title: "Sort Colors",
                difficulty: "Medium",
                description: "Given an array nums with n objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent, with the colors in the order red, white, and blue. We will use the integers 0, 1, and 2 to represent the color red, white, and blue, respectively.",
                examples: [
                    {
                        input: "nums = [2,0,2,1,1,0]",
                        output: "[0,0,1,1,2,2]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[2,0,2,1,1,0]", output: "[0,0,1,1,2,2]", hidden: false },
                    { input: "[2,0,1]", output: "[0,1,2]", hidden: false },
                    { input: "[0]", output: "[0]", hidden: true }
                ],
                topics: ["Array", "Two Pointers", "Sorting"]
            },
            {
                title: "Minimum Window Substring",
                difficulty: "Hard",
                description: "Given two strings s and t of lengths m and n respectively, return the minimum window substring of s such that every character in t (including duplicates) is included in the window. If there is no such substring, return the empty string \"\".",
                examples: [
                    {
                        input: "s = \"ADOBECODEBANC\", t = \"ABC\"",
                        output: "\"BANC\"",
                        explanation: "The minimum window substring \"BANC\" includes 'A', 'B', and 'C' from string t."
                    }
                ],
                testCases: [
                    { input: "ADOBECODEBANC\nABC", output: "BANC", hidden: false },
                    { input: "a\na", output: "a", hidden: false },
                    { input: "a\naa", output: "", hidden: true }
                ],
                topics: ["Hash Table", "String", "Sliding Window"]
            },
            {
                title: "Combinations",
                difficulty: "Medium",
                description: "Given two integers n and k, return all possible combinations of k numbers out of the range [1, n]. You may return the answer in any order.",
                examples: [
                    {
                        input: "n = 4, k = 2",
                        output: "[[2,4],[3,4],[2,3],[1,2],[1,3],[1,4]]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "4\n2", output: "[[2,4],[3,4],[2,3],[1,2],[1,3],[1,4]]", hidden: false },
                    { input: "1\n1", output: "[[1]]", hidden: false },
                    { input: "3\n3", output: "[[1,2,3]]", hidden: true }
                ],
                topics: ["Backtracking"]
            },
            {
                title: "Subsets",
                difficulty: "Medium",
                description: "Given an integer array nums of unique elements, return all possible subsets (the power set). The solution set must not contain duplicate subsets. Return the solution in any order.",
                examples: [
                    {
                        input: "nums = [1,2,3]",
                        output: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[1,2,3]", output: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]", hidden: false },
                    { input: "[0]", output: "[[],[0]]", hidden: false },
                    { input: "[1,2]", output: "[[],[1],[2],[1,2]]", hidden: true }
                ],
                topics: ["Array", "Backtracking", "Bit Manipulation"]
            },
            {
                title: "Word Search",
                difficulty: "Medium",
                description: "Given an m x n grid of characters board and a string word, return true if word exists in the grid. The word can be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once.",
                examples: [
                    {
                        input: "board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"ABCCED\"",
                        output: "true",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]]\nABCCED", output: "true", hidden: false },
                    { input: "[[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]]\nSEE", output: "true", hidden: false },
                    { input: "[[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]]\nABCB", output: "false", hidden: true }
                ],
                topics: ["Array", "Backtracking", "Matrix"]
            },
            {
                title: "Remove Duplicates from Sorted Array II",
                difficulty: "Medium",
                description: "Given an integer array nums sorted in non-decreasing order, remove some duplicates in-place such that each unique element appears at most twice. The relative order of the elements should be kept the same.",
                examples: [
                    {
                        input: "nums = [1,1,1,2,2,3]",
                        output: "5, nums = [1,1,2,2,3,_]",
                        explanation: "Your function should return k = 5, with the first five elements of nums being 1, 1, 2, 2 and 3 respectively."
                    }
                ],
                testCases: [
                    { input: "[1,1,1,2,2,3]", output: "5", hidden: false },
                    { input: "[0,0,1,1,1,1,2,3,3]", output: "7", hidden: false },
                    { input: "[1,1,1,1]", output: "2", hidden: true }
                ],
                topics: ["Array", "Two Pointers"]
            },
            {
                title: "Search in Rotated Sorted Array II",
                difficulty: "Medium",
                description: "There is an integer array nums sorted in non-decreasing order (not necessarily with distinct values). Before being passed to your function, nums is rotated at an unknown pivot index k. Given the array nums after the rotation and an integer target, return true if target is in nums, or false if it is not in nums.",
                examples: [
                    {
                        input: "nums = [2,5,6,0,0,1,2], target = 0",
                        output: "true",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[2,5,6,0,0,1,2]\n0", output: "true", hidden: false },
                    { input: "[2,5,6,0,0,1,2]\n3", output: "false", hidden: false },
                    { input: "[1,0,1,1,1]\n0", output: "true", hidden: true }
                ],
                topics: ["Array", "Binary Search"]
            },
            {
                title: "Largest Rectangle in Histogram",
                difficulty: "Hard",
                description: "Given an array of integers heights representing the histogram's bar height where the width of each bar is 1, return the area of the largest rectangle in the histogram.",
                examples: [
                    {
                        input: "heights = [2,1,5,6,2,3]",
                        output: "10",
                        explanation: "The above is a histogram where width of each bar is 1. The largest rectangle is shown in the red area, which has an area = 10 units."
                    }
                ],
                testCases: [
                    { input: "[2,1,5,6,2,3]", output: "10", hidden: false },
                    { input: "[2,4]", output: "4", hidden: false },
                    { input: "[1,1]", output: "2", hidden: true }
                ],
                topics: ["Array", "Stack", "Monotonic Stack"]
            },
            {
                title: "Maximal Rectangle",
                difficulty: "Hard",
                description: "Given a rows x cols binary matrix filled with 0's and 1's, find the largest rectangle containing only 1's and return its area.",
                examples: [
                    {
                        input: "matrix = [[\"1\",\"0\",\"1\",\"0\",\"0\"],[\"1\",\"0\",\"1\",\"1\",\"1\"],[\"1\",\"1\",\"1\",\"1\",\"1\"],[\"1\",\"0\",\"0\",\"1\",\"0\"]]",
                        output: "6",
                        explanation: "The maximal rectangle is shown in the above picture."
                    }
                ],
                testCases: [
                    { input: "[[\"1\",\"0\",\"1\",\"0\",\"0\"],[\"1\",\"0\",\"1\",\"1\",\"1\"],[\"1\",\"1\",\"1\",\"1\",\"1\"],[\"1\",\"0\",\"0\",\"1\",\"0\"]]", output: "6", hidden: false },
                    { input: "[]", output: "0", hidden: false },
                    { input: "[[\"0\"]]", output: "0", hidden: true }
                ],
                topics: ["Array", "Dynamic Programming", "Stack", "Matrix", "Monotonic Stack"]
            },
            {
                title: "Partition List",
                difficulty: "Medium",
                description: "Given the head of a linked list and a value x, partition it such that all nodes with values less than x come before nodes with values greater than or equal to x. You should preserve the original relative order of the nodes in each of the two partitions.",
                examples: [
                    {
                        input: "head = [1,4,3,2,5,2], x = 3",
                        output: "[1,2,2,4,3,5]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[1,4,3,2,5,2]\n3", output: "[1,2,2,4,3,5]", hidden: false },
                    { input: "[2,1]\n2", output: "[1,2]", hidden: false },
                    { input: "[1]\n2", output: "[1]", hidden: true }
                ],
                topics: ["Linked List", "Two Pointers"]
            },
            {
                title: "Scramble String",
                difficulty: "Hard",
                description: "We can scramble a string s to get a string t using the following algorithm: If the length of the string is 1, stop. If the length of the string is > 1, do the following: Split the string into two non-empty substrings at a random index, i.e., if the string is s, divide it to x and y where s = x + y. Randomly decide to swap the two substrings or to keep them in the same order. i.e., after this step, s may become s = x + y or s = y + x. Apply step 1 recursively on each of the two substrings x and y.",
                examples: [
                    {
                        input: "s1 = \"great\", s2 = \"rgeat\"",
                        output: "true",
                        explanation: "One possible scenario applied on s1 is: \"great\" --> \"gr/eat\" // divide at index 2 --> \"gr/eat\" // random decision is not to swap the two substrings and keep them in order --> \"g/r / e/at\" // apply the same algorithm recursively on both substrings. divide at index 0 for the left substring, and divide at index 3 for the right substring --> \"gr/e/at\" // random decision was to swap the first substring and to keep the second substring in the same order --> \"r/g/e/at\" // random decision is to swap the first substring and not the second --> \"r/g/e/ a/t\" // random decision is not to swap the fifth substring and not the sixth --> \"r/g/e/a/t\" // random decision is not to swap any substring --> \"rgeat\" // the algorithm stops now, and s1 is now \"rgeat\" which is s2."
                    }
                ],
                testCases: [
                    { input: "great\nrgeat", output: "true", hidden: false },
                    { input: "abcde\ncaebd", output: "false", hidden: false },
                    { input: "a\na", output: "true", hidden: true }
                ],
                topics: ["String", "Dynamic Programming"]
            },
            {
                title: "Merge Sorted Array",
                difficulty: "Easy",
                description: "You are given two integer arrays nums1 and nums2, sorted in non-decreasing order, and two integers m and n, representing the number of elements in nums1 and nums2 respectively. Merge nums1 and nums2 into a single array sorted in non-decreasing order.",
                examples: [
                    {
                        input: "nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3",
                        output: "[1,2,2,3,5,6]",
                        explanation: "The arrays we are merging are [1,2,3] and [2,5,6]. The result of the merge is [1,2,2,3,5,6] with the underlined elements coming from nums1."
                    }
                ],
                testCases: [
                    { input: "[1,2,3,0,0,0]\n3\n[2,5,6]\n3", output: "[1,2,2,3,5,6]", hidden: false },
                    { input: "[1]\n1\n[]\n0", output: "[1]", hidden: false },
                    { input: "[0]\n0\n[1]\n1", output: "[1]", hidden: true }
                ],
                topics: ["Array", "Two Pointers", "Sorting"]
            },
            {
                title: "Gray Code",
                difficulty: "Medium",
                description: "An n-bit gray code sequence is a sequence of 2^n integers where: Every integer is in the inclusive range [0, 2^n - 1], The first integer is 0, An integer appears no more than once in the sequence, The binary representation of every pair of adjacent integers differs by exactly one bit, and The binary representation of the first and last integers differs by exactly one bit.",
                examples: [
                    {
                        input: "n = 2",
                        output: "[0,1,3,2]",
                        explanation: "The binary representation of [0,1,3,2] is [00,01,11,10]. - 00 and 01 differ by one bit - 01 and 11 differ by one bit - 11 and 10 differ by one bit - 10 and 00 differ by one bit [0,2,3,1] is also a valid gray code sequence, whose binary representation is [00,10,11,01]. - 00 and 10 differ by one bit - 10 and 11 differ by one bit - 11 and 01 differ by one bit - 01 and 00 differ by one bit"
                    }
                ],
                testCases: [
                    { input: "2", output: "[0,1,3,2]", hidden: false },
                    { input: "1", output: "[0,1]", hidden: false },
                    { input: "3", output: "[0,1,3,2,6,7,5,4]", hidden: true }
                ],
                topics: ["Math", "Backtracking", "Bit Manipulation"]
            },
            {
                title: "Subsets II",
                difficulty: "Medium",
                description: "Given an integer array nums that may contain duplicates, return all possible subsets (the power set). The solution set must not contain duplicate subsets. Return the solution in any order.",
                examples: [
                    {
                        input: "nums = [1,2,2]",
                        output: "[[],[1],[1,2],[1,2,2],[2],[2,2]]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[1,2,2]", output: "[[],[1],[1,2],[1,2,2],[2],[2,2]]", hidden: false },
                    { input: "[0]", output: "[[],[0]]", hidden: false },
                    { input: "[4,4,4,1,4]", output: "[[],[1],[1,4],[1,4,4],[1,4,4,4],[1,4,4,4,4],[4],[4,4],[4,4,4],[4,4,4,4]]", hidden: true }
                ],
                topics: ["Array", "Backtracking", "Bit Manipulation"]
            },
            {
                title: "Decode Ways",
                difficulty: "Medium",
                description: "A message containing letters from A-Z can be encoded into numbers using the following mapping: 'A' -> \"1\", 'B' -> \"2\", ..., 'Z' -> \"26\". To decode an encoded message, all the digits must be grouped then mapped back into letters using the reverse of the mapping above (there may be multiple ways). Given a string s containing only digits, return the number of ways to decode it.",
                examples: [
                    {
                        input: "s = \"12\"",
                        output: "2",
                        explanation: "\"12\" could be decoded as \"AB\" (1 2) or \"L\" (12)."
                    }
                ],
                testCases: [
                    { input: "12", output: "2", hidden: false },
                    { input: "226", output: "3", hidden: false },
                    { input: "0", output: "0", hidden: true }
                ],
                topics: ["String", "Dynamic Programming"]
            },
            {
                title: "Reverse Linked List II",
                difficulty: "Medium",
                description: "Given the head of a singly linked list and two integers left and right where left <= right, reverse the nodes of the list from position left to position right, and return the reversed list.",
                examples: [
                    {
                        input: "head = [1,2,3,4,5], left = 2, right = 4",
                        output: "[1,4,3,2,5]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[1,2,3,4,5]\n2\n4", output: "[1,4,3,2,5]", hidden: false },
                    { input: "[5]\n1\n1", output: "[5]", hidden: false },
                    { input: "[3,5]\n1\n2", output: "[5,3]", hidden: true }
                ],
                topics: ["Linked List"]
            },
            {
                title: "Restore IP Addresses",
                difficulty: "Medium",
                description: "A valid IP address consists of exactly four integers separated by single dots. Each integer is between 0 and 255 (inclusive) and cannot have leading zeros. Given a string s containing only digits, return all possible valid IP addresses that can be formed by inserting dots into s. You are not allowed to reorder or remove any digits in s. You may return the valid IP addresses in any order.",
                examples: [
                    {
                        input: "s = \"25525511135\"",
                        output: "[\"255.255.11.135\",\"255.255.111.35\"]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "25525511135", output: "[\"255.255.11.135\",\"255.255.111.35\"]", hidden: false },
                    { input: "0000", output: "[\"0.0.0.0\"]", hidden: false },
                    { input: "1111", output: "[\"1.1.1.1\"]", hidden: true }
                ],
                topics: ["String", "Backtracking"]
            }
        ];
        
        // Insert the additional problems without clearing
        await Problem.insertMany(moreProblems);
        console.log(`Inserted ${moreProblems.length} more problems`);
        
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

seedAllProblems();
