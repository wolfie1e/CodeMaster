const mongoose = require('mongoose');
const Problem = require('./models/Problem');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/codemaster';

const sampleProblems = [
    {
        title: "Two Sum",
        difficulty: "Easy",
        description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
        examples: [
            {
                input: "nums = [2,7,11,15], target = 9",
                output: "[0,1]",
                explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]."
            }
        ],
        testCases: [
            { input: "[2,7,11,15]\n9", output: "[0,1]", hidden: false },
            { input: "[3,2,4]\n6", output: "[1,2]", hidden: false },
            { input: "[3,3]\n6", output: "[0,1]", hidden: true }
        ],
        topics: ["Array", "Hash Table"]
    },
    {
        title: "Add Two Numbers",
        difficulty: "Medium",
        description: "You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.",
        examples: [
            {
                input: "l1 = [2,4,3], l2 = [5,6,4]",
                output: "[7,0,8]",
                explanation: "342 + 465 = 807."
            }
        ],
        testCases: [
            { input: "[2,4,3]\n[5,6,4]", output: "[7,0,8]", hidden: false },
            { input: "[0]\n[0]", output: "[0]", hidden: false },
            { input: "[9,9,9,9,9,9,9]\n[9,9,9,9]", output: "[8,9,9,9,0,0,0,1]", hidden: true }
        ],
        topics: ["Linked List", "Math", "Recursion"]
    },
    {
        title: "Longest Substring Without Repeating Characters",
        difficulty: "Medium",
        description: "Given a string s, find the length of the longest substring without repeating characters.",
        examples: [
            {
                input: "s = \"abcabcbb\"",
                output: "3",
                explanation: "The answer is \"abc\", with the length of 3."
            }
        ],
        testCases: [
            { input: "abcabcbb", output: "3", hidden: false },
            { input: "bbbbb", output: "1", hidden: false },
            { input: "pwwkew", output: "3", hidden: true }
        ],
        topics: ["Hash Table", "String", "Sliding Window"]
    },
    {
        title: "Median of Two Sorted Arrays",
        difficulty: "Hard",
        description: "Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log (m+n)).",
        examples: [
            {
                input: "nums1 = [1,3], nums2 = [2]",
                output: "2.00000",
                explanation: "merged array = [1,2,3] and median is 2."
            }
        ],
        testCases: [
            { input: "[1,3]\n[2]", output: "2.00000", hidden: false },
            { input: "[1,2]\n[3,4]", output: "2.50000", hidden: false },
            { input: "[0,0]\n[0,0]", output: "0.00000", hidden: true }
        ],
        topics: ["Array", "Binary Search", "Divide and Conquer"]
    },
    {
        title: "Longest Palindromic Substring",
        difficulty: "Medium",
        description: "Given a string s, return the longest palindromic substring in s.",
        examples: [
            {
                input: "s = \"babad\"",
                output: "\"bab\"",
                explanation: "\"aba\" is also a valid answer."
            }
        ],
        testCases: [
            { input: "babad", output: "bab", hidden: false },
            { input: "cbbd", output: "bb", hidden: false },
            { input: "a", output: "a", hidden: true }
        ],
        topics: ["String", "Dynamic Programming"]
    },
    {
        title: "Reverse Integer",
        difficulty: "Easy",
        description: "Given a signed 32-bit integer x, return x with its digits reversed. If reversing x causes the value to go outside the signed 32-bit integer range [-2^31, 2^31 - 1], then return 0.",
        examples: [
            {
                input: "x = 123",
                output: "321",
                explanation: ""
            }
        ],
        testCases: [
            { input: "123", output: "321", hidden: false },
            { input: "-123", output: "-321", hidden: false },
            { input: "120", output: "21", hidden: true }
        ],
        topics: ["Math"]
    },
    {
        title: "String to Integer (atoi)",
        difficulty: "Medium",
        description: "Implement the myAtoi(string s) function, which converts a string to a 32-bit signed integer (similar to C/C++'s atoi function).",
        examples: [
            {
                input: "s = \"42\"",
                output: "42",
                explanation: "The underlined characters are what is read in, the caret is the current reader position."
            }
        ],
        testCases: [
            { input: "42", output: "42", hidden: false },
            { input: "   -42", output: "-42", hidden: false },
            { input: "4193 with words", output: "4193", hidden: true }
        ],
        topics: ["String"]
    },
    {
        title: "Palindrome Number",
        difficulty: "Easy",
        description: "Given an integer x, return true if x is palindrome integer. An integer is a palindrome when it reads the same backward as forward.",
        examples: [
            {
                input: "x = 121",
                output: "true",
                explanation: "121 reads as 121 from left to right and from right to left."
            }
        ],
        testCases: [
            { input: "121", output: "true", hidden: false },
            { input: "-121", output: "false", hidden: false },
            { input: "10", output: "false", hidden: true }
        ],
        topics: ["Math"]
    },
    {
        title: "Regular Expression Matching",
        difficulty: "Hard",
        description: "Given an input string s and a pattern p, implement regular expression matching with support for '.' and '*' where '.' matches any single character and '*' matches zero or more of the preceding element.",
        examples: [
            {
                input: "s = \"aa\", p = \"a\"",
                output: "false",
                explanation: "\"a\" does not match the entire string \"aa\"."
            }
        ],
        testCases: [
            { input: "aa\na", output: "false", hidden: false },
            { input: "aa\na*", output: "true", hidden: false },
            { input: "ab\n.*", output: "true", hidden: true }
        ],
        topics: ["String", "Dynamic Programming", "Recursion"]
    },
    {
        title: "Container With Most Water",
        difficulty: "Medium",
        description: "Given n non-negative integers a1, a2, ..., an , where each represents a point at coordinate (i, ai). n vertical lines are drawn such that the two endpoints of the line i is at (i, ai) and (i, 0). Find two lines, which, together with the x-axis forms a container, such that the container contains the most water.",
        examples: [
            {
                input: "height = [1,8,6,2,5,4,8,3,7]",
                output: "49",
                explanation: "The above vertical lines are represented by array [1,8,6,2,5,4,8,3,7]. In this case, the max area of water (blue section) the container can contain is 49."
            }
        ],
        testCases: [
            { input: "[1,8,6,2,5,4,8,3,7]", output: "49", hidden: false },
            { input: "[1,1]", output: "1", hidden: false },
            { input: "[4,3,2,1,4]", output: "16", hidden: true }
        ],
        topics: ["Array", "Two Pointers", "Greedy"]
    },
    {
        title: "Integer to Roman",
        difficulty: "Medium",
        description: "Roman numerals are represented by seven different symbols: I, V, X, L, C, D and M. Given an integer, convert it to a roman numeral.",
        examples: [
            {
                input: "num = 3",
                output: "\"III\"",
                explanation: ""
            }
        ],
        testCases: [
            { input: "3", output: "III", hidden: false },
            { input: "4", output: "IV", hidden: false },
            { input: "9", output: "IX", hidden: true }
        ],
        topics: ["Hash Table", "Math", "String"]
    },
    {
        title: "Roman to Integer",
        difficulty: "Easy",
        description: "Roman numerals are represented by seven different symbols: I, V, X, L, C, D and M. Given a roman numeral, convert it to an integer.",
        examples: [
            {
                input: "s = \"III\"",
                output: "3",
                explanation: ""
            }
        ],
        testCases: [
            { input: "III", output: "3", hidden: false },
            { input: "IV", output: "4", hidden: false },
            { input: "IX", output: "9", hidden: true }
        ],
        topics: ["Hash Table", "Math", "String"]
    },
    {
        title: "Longest Common Prefix",
        difficulty: "Easy",
        description: "Write a function to find the longest common prefix string amongst an array of strings. If there is no common prefix, return an empty string \"\".",
        examples: [
            {
                input: "strs = [\"flower\",\"flow\",\"flight\"]",
                output: "\"fl\"",
                explanation: ""
            }
        ],
        testCases: [
            { input: "[\"flower\",\"flow\",\"flight\"]", output: "fl", hidden: false },
            { input: "[\"dog\",\"racecar\",\"car\"]", output: "", hidden: false },
            { input: "[\"ab\", \"a\"]", output: "a", hidden: true }
        ],
        topics: ["String"]
    },
    {
        title: "3Sum",
        difficulty: "Medium",
        description: "Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.",
        examples: [
            {
                input: "nums = [-1,0,1,2,-1,-4]",
                output: "[[-1,-1,2],[-1,0,1]]",
                explanation: ""
            }
        ],
        testCases: [
            { input: "[-1,0,1,2,-1,-4]", output: "[[-1,-1,2],[-1,0,1]]", hidden: false },
            { input: "[]", output: "[]", hidden: false },
            { input: "[0]", output: "[]", hidden: true }
        ],
        topics: ["Array", "Two Pointers", "Sorting"]
    },
    {
        title: "3Sum Closest",
        difficulty: "Medium",
        description: "Given an integer array nums of length n and an integer target, find three integers in nums such that the sum is closest to target.",
        examples: [
            {
                input: "nums = [-1,2,1,-4], target = 1",
                output: "2",
                explanation: "The sum that is closest to the target is 2. (-1 + 2 + 1 = 2)."
            }
        ],
        testCases: [
            { input: "[-1,2,1,-4]\n1", output: "2", hidden: false },
            { input: "[0,0,0]\n1", output: "0", hidden: false },
            { input: "[1,1,1,0]\n-100", output: "2", hidden: true }
        ],
        topics: ["Array", "Two Pointers", "Sorting"]
    },
    {
        title: "Letter Combinations of a Phone Number",
        difficulty: "Medium",
        description: "Given a string containing digits from 2-9 inclusive, return all possible letter combinations that the number could represent. Return the answer in any order.",
        examples: [
            {
                input: "digits = \"23\"",
                output: "[\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"]",
                explanation: ""
            }
        ],
        testCases: [
            { input: "23", output: "[\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"]", hidden: false },
            { input: "", output: "[]", hidden: false },
            { input: "2", output: "[\"a\",\"b\",\"c\"]", hidden: true }
        ],
        topics: ["Hash Table", "String", "Backtracking"]
    },
    {
        title: "4Sum",
        difficulty: "Medium",
        description: "Given an array nums of n integers, return an array of all the unique quadruplets [nums[a], nums[b], nums[c], nums[d]] such that nums[a] + nums[b] + nums[c] + nums[d] == target.",
        examples: [
            {
                input: "nums = [1,0,-1,0,-2,2], target = 0",
                output: "[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]",
                explanation: ""
            }
        ],
        testCases: [
            { input: "[1,0,-1,0,-2,2]\n0", output: "[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]", hidden: false },
            { input: "[2,2,2,2,2]\n8", output: "[[2,2,2,2]]", hidden: false },
            { input: "[]\n0", output: "[]", hidden: true }
        ],
        topics: ["Array", "Two Pointers", "Sorting"]
    },
    {
        title: "Remove Nth Node From End of List",
        difficulty: "Medium",
        description: "Given the head of a linked list, remove the nth node from the end of the list and return its head.",
        examples: [
            {
                input: "head = [1,2,3,4,5], n = 2",
                output: "[1,2,3,5]",
                explanation: ""
            }
        ],
        testCases: [
            { input: "[1,2,3,4,5]\n2", output: "[1,2,3,5]", hidden: false },
            { input: "[1]\n1", output: "[]", hidden: false },
            { input: "[1,2]\n1", output: "[1]", hidden: true }
        ],
        topics: ["Linked List", "Two Pointers"]
    },
    {
        title: "Valid Parentheses",
        difficulty: "Easy",
        description: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
        examples: [
            {
                input: "s = \"()\"",
                output: "true",
                explanation: ""
            }
        ],
        testCases: [
            { input: "()", output: "true", hidden: false },
            { input: "()[]{}", output: "true", hidden: false },
            { input: "(]", output: "false", hidden: true }
        ],
        topics: ["String", "Stack"]
    },
    {
        title: "Merge Two Sorted Lists",
        difficulty: "Easy",
        description: "Merge two sorted linked lists and return it as a sorted list. The list should be made by splicing together the nodes of the first two lists.",
        examples: [
            {
                input: "list1 = [1,2,4], list2 = [1,3,4]",
                output: "[1,1,2,3,4,4]",
                explanation: ""
            }
        ],
        testCases: [
            { input: "[1,2,4]\n[1,3,4]", output: "[1,1,2,3,4,4]", hidden: false },
            { input: "[]\n[]", output: "[]", hidden: false },
            { input: "[]\n[0]", output: "[0]", hidden: true }
        ],
        topics: ["Linked List", "Recursion"]
    },
    {
        title: "Generate Parentheses",
        difficulty: "Medium",
        description: "Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses.",
        examples: [
            {
                input: "n = 3",
                output: "[\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"]",
                explanation: ""
            }
        ],
        testCases: [
            { input: "3", output: "[\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"]", hidden: false },
            { input: "1", output: "[\"()\"]", hidden: false },
            { input: "2", output: "[\"(())\",\"()()\"]", hidden: true }
        ],
        topics: ["String", "Dynamic Programming", "Backtracking"]
    },
    {
        title: "Merge k Sorted Lists",
        difficulty: "Hard",
        description: "You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.",
        examples: [
            {
                input: "lists = [[1,4,5],[1,3,4],[2,6]]",
                output: "[1,1,2,3,4,4,5,6]",
                explanation: "The linked-lists are: [1->4->5, 1->3->4, 2->6]. Merging them into one sorted list: 1->1->2->3->4->4->5->6."
            }
        ],
        testCases: [
            { input: "[[1,4,5],[1,3,4],[2,6]]", output: "[1,1,2,3,4,4,5,6]", hidden: false },
            { input: "[]", output: "[]", hidden: false },
            { input: "[[]]", output: "[]", hidden: true }
        ],
        topics: ["Linked List", "Divide and Conquer", "Heap (Priority Queue)", "Merge Sort"]
    },
    {
        title: "Swap Nodes in Pairs",
        difficulty: "Medium",
        description: "Given a linked list, swap every two adjacent nodes and return its head. You must solve the problem without modifying the values in the list's nodes (i.e., only nodes themselves may be changed.)",
        examples: [
            {
                input: "head = [1,2,3,4]",
                output: "[2,1,4,3]",
                explanation: ""
            }
        ],
        testCases: [
            { input: "[1,2,3,4]", output: "[2,1,4,3]", hidden: false },
            { input: "[]", output: "[]", hidden: false },
            { input: "[1]", output: "[1]", hidden: true }
        ],
        topics: ["Linked List", "Recursion"]
    },
    {
        title: "Reverse Nodes in k-Group",
        difficulty: "Hard",
        description: "Given a linked list, reverse the nodes of a linked list k at a time and return its modified list. k is a positive integer and is less than or equal to the length of the linked list.",
        examples: [
            {
                input: "head = [1,2,3,4,5], k = 2",
                output: "[2,1,4,3,5]",
                explanation: ""
            }
        ],
        testCases: [
            { input: "[1,2,3,4,5]\n2", output: "[2,1,4,3,5]", hidden: false },
            { input: "[1,2,3,4,5]\n3", output: "[3,2,1,4,5]", hidden: false },
            { input: "[1,2,3,4,5]\n1", output: "[1,2,3,4,5]", hidden: true }
        ],
        topics: ["Linked List", "Recursion"]
    },
    {
        title: "Remove Duplicates from Sorted Array",
        difficulty: "Easy",
        description: "Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. The relative order of the elements should be kept the same.",
        examples: [
            {
                input: "nums = [1,1,2]",
                output: "2, nums = [1,2,_]",
                explanation: "Your function should return k = 2, with the first two elements of nums being 1 and 2 respectively."
            }
        ],
        testCases: [
            { input: "[1,1,2]", output: "2", hidden: false },
            { input: "[0,0,1,1,1,2,2,3,3,4]", output: "5", hidden: false },
            { input: "[1,2,3]", output: "3", hidden: true }
        ],
        topics: ["Array", "Two Pointers"]
    },
    {
        title: "Remove Element",
        difficulty: "Easy",
        description: "Given an integer array nums and an integer val, remove all occurrences of val in nums in-place. The relative order of the elements may be changed.",
        examples: [
            {
                input: "nums = [3,2,2,3], val = 3",
                output: "2, nums = [2,2,_,_]",
                explanation: "Your function should return k = 2, with the first two elements of nums being 2."
            }
        ],
        testCases: [
            { input: "[3,2,2,3]\n3", output: "2", hidden: false },
            { input: "[0,1,2,2,3,0,4,2]\n2", output: "5", hidden: false },
            { input: "[1]\n1", output: "0", hidden: true }
        ],
        topics: ["Array", "Two Pointers"]
    },
    {
        title: "Implement strStr()",
        difficulty: "Easy",
        description: "Implement strStr(). Return the index of the first occurrence of needle in haystack, or -1 if needle is not part of haystack.",
        examples: [
            {
                input: "haystack = \"hello\", needle = \"ll\"",
                output: "2",
                explanation: ""
            }
        ],
        testCases: [
            { input: "hello\nll", output: "2", hidden: false },
            { input: "aaaaa\nbba", output: "-1", hidden: false },
            { input: "\n", output: "0", hidden: true }
        ],
        topics: ["Two Pointers", "String", "String Matching"]
    },
    {
        title: "Divide Two Integers",
        difficulty: "Medium",
        description: "Given two integers dividend and divisor, divide two integers without using multiplication, division, and mod operator.",
        examples: [
            {
                input: "dividend = 10, divisor = 3",
                output: "3",
                explanation: "10/3 = truncate(3.33333..) = 3."
            }
        ],
        testCases: [
            { input: "10\n3", output: "3", hidden: false },
            { input: "7\n-3", output: "-2", hidden: false },
            { input: "0\n1", output: "0", hidden: true }
        ],
        topics: ["Math", "Bit Manipulation"]
    }
];

async function seedDatabase() {
    try {
        await mongoose.connect(MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        
        console.log('Connected to MongoDB');
        
        // Clear existing problems
        await Problem.deleteMany({});
        console.log('Cleared existing problems');
        
        // Insert sample problems
        await Problem.insertMany(sampleProblems);
        console.log(`Inserted ${sampleProblems.length} sample problems`);
        
        console.log('Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

// Export for use in other scripts
module.exports = { sampleProblems };

seedDatabase();
