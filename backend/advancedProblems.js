const mongoose = require('mongoose');
const Problem = require('./models/Problem');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/codemaster';

async function seedAdvancedProblems() {
    try {
        await mongoose.connect(MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        
        console.log('Connected to MongoDB');
        
        // 20 high-quality advanced problems covering graphs, trees, and advanced algorithms
        const advancedProblems = [
            {
                title: "Binary Tree Inorder Traversal",
                difficulty: "Easy",
                description: "Given the root of a binary tree, return the inorder traversal of its nodes' values.",
                examples: [
                    {
                        input: "root = [1,null,2,3]",
                        output: "[1,3,2]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[1,null,2,3]", output: "[1,3,2]", hidden: false },
                    { input: "[]", output: "[]", hidden: false },
                    { input: "[1]", output: "[1]", hidden: true }
                ],
                topics: ["Stack", "Tree", "Depth-First Search", "Binary Tree"]
            },
            {
                title: "Validate Binary Search Tree",
                difficulty: "Medium",
                description: "Given the root of a binary tree, determine if it is a valid binary search tree (BST).",
                examples: [
                    {
                        input: "root = [2,1,3]",
                        output: "true",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[2,1,3]", output: "true", hidden: false },
                    { input: "[5,1,4,null,null,3,6]", output: "false", hidden: false },
                    { input: "[2,2,2]", output: "false", hidden: true }
                ],
                topics: ["Tree", "Depth-First Search", "Binary Search Tree", "Binary Tree"]
            },
            {
                title: "Binary Tree Level Order Traversal",
                difficulty: "Medium",
                description: "Given the root of a binary tree, return the level order traversal of its nodes' values. (i.e., from left to right, level by level).",
                examples: [
                    {
                        input: "root = [3,9,20,null,null,15,7]",
                        output: "[[3],[9,20],[15,7]]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[3,9,20,null,null,15,7]", output: "[[3],[9,20],[15,7]]", hidden: false },
                    { input: "[1]", output: "[[1]]", hidden: false },
                    { input: "[]", output: "[]", hidden: true }
                ],
                topics: ["Tree", "Breadth-First Search", "Binary Tree"]
            },
            {
                title: "Maximum Depth of Binary Tree",
                difficulty: "Easy",
                description: "Given the root of a binary tree, return its maximum depth. A binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.",
                examples: [
                    {
                        input: "root = [3,9,20,null,null,15,7]",
                        output: "3",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[3,9,20,null,null,15,7]", output: "3", hidden: false },
                    { input: "[1,null,2]", output: "2", hidden: false },
                    { input: "[]", output: "0", hidden: true }
                ],
                topics: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"]
            },
            {
                title: "Construct Binary Tree from Preorder and Inorder Traversal",
                difficulty: "Medium",
                description: "Given two integer arrays preorder and inorder where preorder is the preorder traversal of a binary tree and inorder is the inorder traversal of the same tree, construct and return the binary tree.",
                examples: [
                    {
                        input: "preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]",
                        output: "[3,9,20,null,null,15,7]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[3,9,20,15,7]\n[9,3,15,20,7]", output: "[3,9,20,null,null,15,7]", hidden: false },
                    { input: "[-1]\n[-1]", output: "[-1]", hidden: false },
                    { input: "[1,2]\n[1,2]", output: "[1,null,2]", hidden: true }
                ],
                topics: ["Array", "Hash Table", "Divide and Conquer", "Tree", "Binary Tree"]
            },
            {
                title: "Number of Islands",
                difficulty: "Medium",
                description: "Given an m x n 2D binary grid grid which represents a map of '1's (land) and '0's (water), return the number of islands.",
                examples: [
                    {
                        input: "grid = [[\"1\",\"1\",\"1\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"0\",\"0\"]]",
                        output: "1",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[[\"1\",\"1\",\"1\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"0\",\"0\"]]", output: "1", hidden: false },
                    { input: "[[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"1\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"1\",\"1\"]]", output: "3", hidden: false },
                    { input: "[[\"1\"]]", output: "1", hidden: true }
                ],
                topics: ["Array", "Depth-First Search", "Breadth-First Search", "Union Find", "Matrix"]
            },
            {
                title: "Course Schedule",
                difficulty: "Medium",
                description: "There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take course bi first if you want to take course ai. Return true if you can finish all courses. Otherwise, return false.",
                examples: [
                    {
                        input: "numCourses = 2, prerequisites = [[1,0]]",
                        output: "true",
                        explanation: "There are a total of 2 courses to take. To take course 1 you should have finished course 0. So it is possible."
                    }
                ],
                testCases: [
                    { input: "2\n[[1,0]]", output: "true", hidden: false },
                    { input: "2\n[[1,0],[0,1]]", output: "false", hidden: false },
                    { input: "1\n[]", output: "true", hidden: true }
                ],
                topics: ["Depth-First Search", "Breadth-First Search", "Graph", "Topological Sort"]
            },
            {
                title: "Clone Graph",
                difficulty: "Medium",
                description: "Given a reference of a node in a connected undirected graph. Return a deep copy (clone) of the graph.",
                examples: [
                    {
                        input: "adjList = [[2,4],[1,3],[2,4],[1,3]]",
                        output: "[[2,4],[1,3],[2,4],[1,3]]",
                        explanation: "There are 4 nodes in the graph."
                    }
                ],
                testCases: [
                    { input: "[[2,4],[1,3],[2,4],[1,3]]", output: "[[2,4],[1,3],[2,4],[1,3]]", hidden: false },
                    { input: "[[]]", output: "[[]]", hidden: false },
                    { input: "[]", output: "[]", hidden: true }
                ],
                topics: ["Hash Table", "Depth-First Search", "Breadth-First Search", "Graph"]
            },
            {
                title: "Word Ladder",
                difficulty: "Hard",
                description: "A transformation sequence from word beginWord to word endWord using a dictionary wordList is a sequence of words beginWord -> s1 -> s2 -> ... -> sk such that: Every adjacent pair of words differs by a single letter. Every si for 1 <= i <= k is in wordList. Note that beginWord does not need to be in wordList. sk == endWord. Given two words, beginWord and endWord, and a dictionary wordList, return the length of the shortest transformation sequence from beginWord to endWord, or 0 if no such sequence exists.",
                examples: [
                    {
                        input: "beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]",
                        output: "5",
                        explanation: "One shortest transformation sequence is \"hit\" -> \"hot\" -> \"dot\" -> \"dog\" -> \"cog\", which is 5 words long."
                    }
                ],
                testCases: [
                    { input: "hit\ncog\n[\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]", output: "5", hidden: false },
                    { input: "hit\ncog\n[\"hot\",\"dot\",\"dog\",\"lot\",\"log\"]", output: "0", hidden: false },
                    { input: "a\nc\n[\"a\",\"b\",\"c\"]", output: "2", hidden: true }
                ],
                topics: ["Hash Table", "String", "Breadth-First Search"]
            },
            {
                title: "Surrounded Regions",
                difficulty: "Medium",
                description: "Given an m x n matrix board containing 'X' and 'O', capture all regions that are 4-directionally surrounded by 'X'. A region is captured by flipping all 'O's into 'X's in that surrounded region.",
                examples: [
                    {
                        input: "board = [[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"O\",\"O\",\"X\"],[\"X\",\"X\",\"O\",\"X\"],[\"X\",\"O\",\"X\",\"X\"]]",
                        output: "[[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"O\",\"X\",\"X\"]]",
                        explanation: "Notice that an 'O' should not be flipped if it is on the border, or if it is adjacent to an 'O' that should not be flipped."
                    }
                ],
                testCases: [
                    { input: "[[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"O\",\"O\",\"X\"],[\"X\",\"X\",\"O\",\"X\"],[\"X\",\"O\",\"X\",\"X\"]]", output: "[[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"O\",\"X\",\"X\"]]", hidden: false },
                    { input: "[[\"X\"]]", output: "[[\"X\"]]", hidden: false },
                    { input: "[[\"O\"]]", output: "[[\"O\"]]", hidden: true }
                ],
                topics: ["Array", "Depth-First Search", "Breadth-First Search", "Union Find", "Matrix"]
            },
            {
                title: "Palindrome Partitioning",
                difficulty: "Medium",
                description: "Given a string s, partition s such that every substring of the partition is a palindrome. Return all possible palindrome partitioning of s.",
                examples: [
                    {
                        input: "s = \"aab\"",
                        output: "[[\"a\",\"a\",\"b\"],[\"aa\",\"b\"]]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "aab", output: "[[\"a\",\"a\",\"b\"],[\"aa\",\"b\"]]", hidden: false },
                    { input: "raceacar", output: "[[\"r\",\"a\",\"c\",\"e\",\"a\",\"c\",\"a\",\"r\"],[\"r\",\"a\",\"c\",\"e\",\"aca\",\"r\"],[\"r\",\"a\",\"ce\",\"c\",\"a\",\"r\"],[\"r\",\"ace\",\"c\",\"a\",\"r\"],[\"race\",\"a\",\"c\",\"a\",\"r\"]]", hidden: false },
                    { input: "a", output: "[[\"a\"]]", hidden: true }
                ],
                topics: ["String", "Dynamic Programming", "Backtracking"]
            },
            {
                title: "Gas Station",
                difficulty: "Medium",
                description: "There are n gas stations along a circular route, where the amount of gas at the ith station is gas[i]. You have a car with an unlimited gas tank and it costs cost[i] of gas to travel from the ith station to its next (i + 1)th station. You begin the journey with an empty tank at one of the gas stations. Given two integer arrays gas and cost, return the starting gas station's index if you can travel around the circuit once in the clockwise direction, otherwise return -1.",
                examples: [
                    {
                        input: "gas = [1,2,3,4,5], cost = [3,4,5,1,2]",
                        output: "3",
                        explanation: "Start at station 3 (index 3) and fill up with 4 unit of gas. Your tank = 0 + 4 = 4. Travel to station 4. Your tank = 4 - 1 + 5 = 8. Travel to station 0. Your tank = 8 - 2 + 1 = 7. Travel to station 1. Your tank = 7 - 3 + 2 = 6. Travel to station 2. Your tank = 6 - 4 + 3 = 5. Travel to station 3. The cost is 5. Your gas is just enough to travel back to station 3. Therefore, return 3 as the starting index."
                    }
                ],
                testCases: [
                    { input: "[1,2,3,4,5]\n[3,4,5,1,2]", output: "3", hidden: false },
                    { input: "[2,3,4]\n[3,4,3]", output: "-1", hidden: false },
                    { input: "[5]\n[4]", output: "0", hidden: true }
                ],
                topics: ["Array", "Greedy"]
            },
            {
                title: "Candy",
                difficulty: "Hard",
                description: "There are n children standing in a line. Each child is assigned a rating value given in the integer array ratings. You are giving candies to these children subjected to the following requirements: Each child must have at least one candy. Children with a higher rating get more candies than their neighbors. Return the minimum number of candies you need to have to distribute the candies to the children.",
                examples: [
                    {
                        input: "ratings = [1,0,2]",
                        output: "5",
                        explanation: "You can allocate to the first, second and third child with 2, 1, 2 candies respectively."
                    }
                ],
                testCases: [
                    { input: "[1,0,2]", output: "5", hidden: false },
                    { input: "[1,2,2]", output: "4", hidden: false },
                    { input: "[1,3,2,2,1]", output: "7", hidden: true }
                ],
                topics: ["Array", "Greedy"]
            },
            {
                title: "Single Number II",
                difficulty: "Medium",
                description: "Given an integer array nums where every element appears three times except for one, which appears exactly once. Find the single element and return it. You must implement a solution with a linear runtime complexity and use only constant extra space.",
                examples: [
                    {
                        input: "nums = [2,2,3,2]",
                        output: "3",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[2,2,3,2]", output: "3", hidden: false },
                    { input: "[0,1,0,1,0,1,99]", output: "99", hidden: false },
                    { input: "[30000,500,100,30000,100,30000,100]", output: "500", hidden: true }
                ],
                topics: ["Array", "Bit Manipulation"]
            },
            {
                title: "Copy List with Random Pointer",
                difficulty: "Medium",
                description: "A linked list of length n is given such that each node contains an additional random pointer, which could point to any node in the list, or null. Construct a deep copy of the list.",
                examples: [
                    {
                        input: "head = [[7,null],[13,0],[11,4],[10,2],[1,0]]",
                        output: "[[7,null],[13,0],[11,4],[10,2],[1,0]]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[[7,null],[13,0],[11,4],[10,2],[1,0]]", output: "[[7,null],[13,0],[11,4],[10,2],[1,0]]", hidden: false },
                    { input: "[[1,1],[2,1]]", output: "[[1,1],[2,1]]", hidden: false },
                    { input: "[[3,null]]", output: "[[3,null]]", hidden: true }
                ],
                topics: ["Hash Table", "Linked List"]
            },
            {
                title: "Word Break",
                difficulty: "Medium",
                description: "Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words. Note that the same word in the dictionary may be reused multiple times in the segmentation.",
                examples: [
                    {
                        input: "s = \"leetcode\", wordDict = [\"leet\",\"code\"]",
                        output: "true",
                        explanation: "Return true because \"leetcode\" can be segmented as \"leet code\"."
                    }
                ],
                testCases: [
                    { input: "leetcode\n[\"leet\",\"code\"]", output: "true", hidden: false },
                    { input: "applepenapple\n[\"apple\",\"pen\"]", output: "true", hidden: false },
                    { input: "catsandog\n[\"cats\",\"dog\",\"sand\",\"and\",\"cat\"]", output: "false", hidden: true }
                ],
                topics: ["Hash Table", "String", "Dynamic Programming", "Trie", "Memoization"]
            },
            {
                title: "Word Break II",
                difficulty: "Hard",
                description: "Given a string s and a dictionary of strings wordDict, add spaces in s to construct a sentence where each word is a valid dictionary word. Return all such possible sentences in any order. Note that the same word in the dictionary may be reused multiple times in the segmentation.",
                examples: [
                    {
                        input: "s = \"catsanddog\", wordDict = [\"cat\",\"cats\",\"and\",\"sand\",\"dog\"]",
                        output: "[\"cats and dog\",\"cat sand dog\"]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "catsanddog\n[\"cat\",\"cats\",\"and\",\"sand\",\"dog\"]", output: "[\"cats and dog\",\"cat sand dog\"]", hidden: false },
                    { input: "pineapplepenapple\n[\"apple\",\"pen\",\"applepen\",\"pine\",\"pineapple\"]", output: "[\"pine apple pen apple\",\"pineapple pen apple\",\"pine applepen apple\"]", hidden: false },
                    { input: "catsandog\n[\"cats\",\"dog\",\"sand\",\"and\",\"cat\"]", output: "[]", hidden: true }
                ],
                topics: ["Array", "Hash Table", "String", "Dynamic Programming", "Backtracking", "Trie", "Memoization"]
            },
            {
                title: "Linked List Cycle",
                difficulty: "Easy",
                description: "Given head, the head of a linked list, determine if the linked list has a cycle in it. There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer.",
                examples: [
                    {
                        input: "head = [3,2,0,-4], pos = 1",
                        output: "true",
                        explanation: "There is a cycle in the linked list, where the tail connects to the 1st node (0-indexed)."
                    }
                ],
                testCases: [
                    { input: "[3,2,0,-4]\n1", output: "true", hidden: false },
                    { input: "[1,2]\n0", output: "true", hidden: false },
                    { input: "[1]\n-1", output: "false", hidden: true }
                ],
                topics: ["Hash Table", "Linked List", "Two Pointers"]
            },
            {
                title: "Linked List Cycle II",
                difficulty: "Medium",
                description: "Given the head of a linked list, return the node where the cycle begins. If there is no cycle, return null. There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer.",
                examples: [
                    {
                        input: "head = [3,2,0,-4], pos = 1",
                        output: "tail connects to node index 1",
                        explanation: "There is a cycle in the linked list, where the tail connects to the second node."
                    }
                ],
                testCases: [
                    { input: "[3,2,0,-4]\n1", output: "1", hidden: false },
                    { input: "[1,2]\n0", output: "0", hidden: false },
                    { input: "[1]\n-1", output: "null", hidden: true }
                ],
                topics: ["Hash Table", "Linked List", "Two Pointers"]
            },
            {
                title: "Reorder List",
                difficulty: "Medium",
                description: "You are given the head of a singly linked-list. The list can be represented as: L0 → L1 → … → Ln - 1 → Ln. Reorder the list to be on the following form: L0 → Ln → L1 → Ln - 1 → L2 → Ln - 2 → …",
                examples: [
                    {
                        input: "head = [1,2,3,4]",
                        output: "[1,4,2,3]",
                        explanation: ""
                    }
                ],
                testCases: [
                    { input: "[1,2,3,4]", output: "[1,4,2,3]", hidden: false },
                    { input: "[1,2,3,4,5]", output: "[1,5,2,4,3]", hidden: false },
                    { input: "[1,2]", output: "[1,2]", hidden: true }
                ],
                topics: ["Linked List", "Two Pointers", "Stack", "Recursion"]
            }
        ];

        // Insert the advanced problems
        await Problem.insertMany(advancedProblems);
        console.log(`Inserted ${advancedProblems.length} advanced problems`);

        // Get total count
        const totalCount = await Problem.countDocuments();
        console.log(`Total problems in database: ${totalCount}`);

        console.log('Advanced problems seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding advanced problems:', error);
        process.exit(1);
    }
}

seedAdvancedProblems();
