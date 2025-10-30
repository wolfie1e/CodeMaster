/**
 * Database Seeding Script
 * Populates MongoDB with coding problems and reference solutions
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Import models
const Problem = require('./models/Problem');
const ReferenceSolution = require('./models/ReferenceSolution');

// Import additional problems
const additionalProblemsData = require('./additional-problems-data');
const moreProblemsData = require('./more-problems-data');
const finalProblemsData = require('./final-problems-data');
const extraProblemsData = require('./extra-problems-data');

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/codemaster';

console.log('🌱 Starting database seeding...');
console.log(`📊 Connecting to MongoDB: ${MONGO_URI}`);

mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log('✅ MongoDB connected successfully');
    seedDatabase();
})
.catch((err) => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
});

// Problem data with reference solutions
const problemsData = [
    // EASY PROBLEMS
    {
        title: "Two Sum",
        difficulty: "Easy",
        description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.",
        examples: [
            {
                input: "nums = [2,7,11,15], target = 9",
                output: "[0,1]",
                explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]."
            },
            {
                input: "nums = [3,2,4], target = 6",
                output: "[1,2]",
                explanation: "Because nums[1] + nums[2] == 6, we return [1, 2]."
            }
        ],
        constraints: [
            "2 <= nums.length <= 10^4",
            "-10^9 <= nums[i] <= 10^9",
            "-10^9 <= target <= 10^9",
            "Only one valid answer exists."
        ],
        testCases: [
            { input: "[2,7,11,15]\n9", expectedOutput: "[0,1]", isHidden: false },
            { input: "[3,2,4]\n6", expectedOutput: "[1,2]", isHidden: false },
            { input: "[3,3]\n6", expectedOutput: "[0,1]", isHidden: true }
        ],
        tags: ["Array", "Hash Table"],
        referenceSolutions: [
            {
                language: "python",
                code: `def two_sum(nums, target):
    hash_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in hash_map:
            return [hash_map[complement], i]
        hash_map[num] = i
    return []`,
                timeComplexity: "O(n)",
                spaceComplexity: "O(n)",
                algorithmType: "hashing"
            }
        ]
    },
    {
        title: "Reverse String",
        difficulty: "Easy",
        description: "Write a function that reverses a string. The input string is given as an array of characters `s`.\n\nYou must do this by modifying the input array in-place with O(1) extra memory.",
        examples: [
            {
                input: 's = ["h","e","l","l","o"]',
                output: '["o","l","l","e","h"]',
                explanation: "Reverse the string in-place."
            },
            {
                input: 's = ["H","a","n","n","a","h"]',
                output: '["h","a","n","n","a","H"]',
                explanation: "Reverse the string in-place."
            }
        ],
        constraints: [
            "1 <= s.length <= 10^5",
            "s[i] is a printable ascii character."
        ],
        testCases: [
            { input: '["h","e","l","l","o"]', expectedOutput: '["o","l","l","e","h"]', isHidden: false },
            { input: '["H","a","n","n","a","h"]', expectedOutput: '["h","a","n","n","a","H"]', isHidden: false }
        ],
        tags: ["Two Pointers", "String"],
        referenceSolutions: [
            {
                language: "python",
                code: `def reverse_string(s):
    left, right = 0, len(s) - 1
    while left < right:
        s[left], s[right] = s[right], s[left]
        left += 1
        right -= 1
    return s`,
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)",
                algorithmType: "two_pointers"
            }
        ]
    },
    {
        title: "Palindrome Number",
        difficulty: "Easy",
        description: "Given an integer `x`, return `true` if `x` is a palindrome, and `false` otherwise.\n\nAn integer is a palindrome when it reads the same backward as forward.",
        examples: [
            {
                input: "x = 121",
                output: "true",
                explanation: "121 reads as 121 from left to right and from right to left."
            },
            {
                input: "x = -121",
                output: "false",
                explanation: "From left to right, it reads -121. From right to left, it becomes 121-. Therefore it is not a palindrome."
            }
        ],
        constraints: ["-2^31 <= x <= 2^31 - 1"],
        testCases: [
            { input: "121", expectedOutput: "true", isHidden: false },
            { input: "-121", expectedOutput: "false", isHidden: false },
            { input: "10", expectedOutput: "false", isHidden: true }
        ],
        tags: ["Math"],
        referenceSolutions: [
            {
                language: "python",
                code: `def is_palindrome(x):
    if x < 0:
        return False
    original = x
    reversed_num = 0
    while x > 0:
        reversed_num = reversed_num * 10 + x % 10
        x //= 10
    return original == reversed_num`,
                timeComplexity: "O(log n)",
                spaceComplexity: "O(1)",
                algorithmType: "math"
            }
        ]
    },
    {
        title: "Binary Search",
        difficulty: "Easy",
        description: "Given an array of integers `nums` which is sorted in ascending order, and an integer `target`, write a function to search `target` in `nums`. If `target` exists, then return its index. Otherwise, return -1.\n\nYou must write an algorithm with O(log n) runtime complexity.",
        examples: [
            {
                input: "nums = [-1,0,3,5,9,12], target = 9",
                output: "4",
                explanation: "9 exists in nums and its index is 4"
            },
            {
                input: "nums = [-1,0,3,5,9,12], target = 2",
                output: "-1",
                explanation: "2 does not exist in nums so return -1"
            }
        ],
        constraints: [
            "1 <= nums.length <= 10^4",
            "-10^4 < nums[i], target < 10^4",
            "All the integers in nums are unique.",
            "nums is sorted in ascending order."
        ],
        testCases: [
            { input: "[-1,0,3,5,9,12]\n9", expectedOutput: "4", isHidden: false },
            { input: "[-1,0,3,5,9,12]\n2", expectedOutput: "-1", isHidden: false }
        ],
        tags: ["Array", "Binary Search"],
        referenceSolutions: [
            {
                language: "python",
                code: `def binary_search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
                timeComplexity: "O(log n)",
                spaceComplexity: "O(1)",
                algorithmType: "binary_search"
            }
        ]
    },
    {
        title: "Maximum Subarray",
        difficulty: "Easy",
        description: "Given an integer array `nums`, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.\n\nA subarray is a contiguous part of an array.",
        examples: [
            {
                input: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
                output: "6",
                explanation: "[4,-1,2,1] has the largest sum = 6."
            },
            {
                input: "nums = [1]",
                output: "1",
                explanation: "The subarray [1] has the largest sum = 1."
            }
        ],
        constraints: [
            "1 <= nums.length <= 10^5",
            "-10^4 <= nums[i] <= 10^4"
        ],
        testCases: [
            { input: "[-2,1,-3,4,-1,2,1,-5,4]", expectedOutput: "6", isHidden: false },
            { input: "[1]", expectedOutput: "1", isHidden: false },
            { input: "[5,4,-1,7,8]", expectedOutput: "23", isHidden: true }
        ],
        tags: ["Array", "Dynamic Programming", "Divide and Conquer"],
        referenceSolutions: [
            {
                language: "python",
                code: `def max_subarray(nums):
    max_sum = current_sum = nums[0]
    for num in nums[1:]:
        current_sum = max(num, current_sum + num)
        max_sum = max(max_sum, current_sum)
    return max_sum`,
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)",
                algorithmType: "dynamic_programming"
            }
        ]
    },
    // MEDIUM PROBLEMS
    {
        title: "Valid Parentheses",
        difficulty: "Medium",
        description: "Given a string `s` containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.",
        examples: [
            {
                input: 's = "()"',
                output: "true",
                explanation: "The string contains valid parentheses."
            },
            {
                input: 's = "()[]{}"',
                output: "true",
                explanation: "All brackets are properly closed."
            },
            {
                input: 's = "(]"',
                output: "false",
                explanation: "Brackets are not properly matched."
            }
        ],
        constraints: [
            "1 <= s.length <= 10^4",
            "s consists of parentheses only '()[]{}'"
        ],
        testCases: [
            { input: "()", expectedOutput: "true", isHidden: false },
            { input: "()[]{}", expectedOutput: "true", isHidden: false },
            { input: "(]", expectedOutput: "false", isHidden: false },
            { input: "([)]", expectedOutput: "false", isHidden: true }
        ],
        tags: ["String", "Stack"],
        referenceSolutions: [
            {
                language: "python",
                code: `def is_valid(s):
    stack = []
    mapping = {')': '(', '}': '{', ']': '['}
    for char in s:
        if char in mapping:
            top_element = stack.pop() if stack else '#'
            if mapping[char] != top_element:
                return False
        else:
            stack.append(char)
    return not stack`,
                timeComplexity: "O(n)",
                spaceComplexity: "O(n)",
                algorithmType: "stack"
            }
        ]
    },
    {
        title: "Merge Two Sorted Lists",
        difficulty: "Medium",
        description: "You are given the heads of two sorted linked lists `list1` and `list2`.\n\nMerge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists.\n\nReturn the head of the merged linked list.",
        examples: [
            {
                input: "list1 = [1,2,4], list2 = [1,3,4]",
                output: "[1,1,2,3,4,4]",
                explanation: "Merge both sorted lists."
            },
            {
                input: "list1 = [], list2 = []",
                output: "[]",
                explanation: "Both lists are empty."
            }
        ],
        constraints: [
            "The number of nodes in both lists is in the range [0, 50].",
            "-100 <= Node.val <= 100",
            "Both list1 and list2 are sorted in non-decreasing order."
        ],
        testCases: [
            { input: "[1,2,4]\n[1,3,4]", expectedOutput: "[1,1,2,3,4,4]", isHidden: false },
            { input: "[]\n[]", expectedOutput: "[]", isHidden: false }
        ],
        tags: ["Linked List", "Recursion"],
        referenceSolutions: [
            {
                language: "python",
                code: `def merge_two_lists(l1, l2):
    dummy = ListNode(0)
    current = dummy
    while l1 and l2:
        if l1.val < l2.val:
            current.next = l1
            l1 = l1.next
        else:
            current.next = l2
            l2 = l2.next
        current = current.next
    current.next = l1 or l2
    return dummy.next`,
                timeComplexity: "O(n + m)",
                spaceComplexity: "O(1)",
                algorithmType: "linked_list"
            }
        ]
    },
    {
        title: "3Sum",
        difficulty: "Medium",
        description: "Given an integer array nums, return all the triplets `[nums[i], nums[j], nums[k]]` such that `i != j`, `i != k`, and `j != k`, and `nums[i] + nums[j] + nums[k] == 0`.\n\nNotice that the solution set must not contain duplicate triplets.",
        examples: [
            {
                input: "nums = [-1,0,1,2,-1,-4]",
                output: "[[-1,-1,2],[-1,0,1]]",
                explanation: "The distinct triplets are [-1,0,1] and [-1,-1,2]."
            }
        ],
        constraints: [
            "3 <= nums.length <= 3000",
            "-10^5 <= nums[i] <= 10^5"
        ],
        testCases: [
            { input: "[-1,0,1,2,-1,-4]", expectedOutput: "[[-1,-1,2],[-1,0,1]]", isHidden: false }
        ],
        tags: ["Array", "Two Pointers", "Sorting"],
        referenceSolutions: [
            {
                language: "python",
                code: `def three_sum(nums):
    nums.sort()
    result = []
    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        left, right = i + 1, len(nums) - 1
        while left < right:
            total = nums[i] + nums[left] + nums[right]
            if total < 0:
                left += 1
            elif total > 0:
                right -= 1
            else:
                result.append([nums[i], nums[left], nums[right]])
                while left < right and nums[left] == nums[left + 1]:
                    left += 1
                while left < right and nums[right] == nums[right - 1]:
                    right -= 1
                left += 1
                right -= 1
    return result`,
                timeComplexity: "O(n^2)",
                spaceComplexity: "O(1)",
                algorithmType: "two_pointers"
            }
        ]
    },
    {
        title: "Longest Substring Without Repeating Characters",
        difficulty: "Medium",
        description: "Given a string `s`, find the length of the longest substring without repeating characters.",
        examples: [
            {
                input: 's = "abcabcbb"',
                output: "3",
                explanation: 'The answer is "abc", with the length of 3.'
            },
            {
                input: 's = "bbbbb"',
                output: "1",
                explanation: 'The answer is "b", with the length of 1.'
            }
        ],
        constraints: [
            "0 <= s.length <= 5 * 10^4",
            "s consists of English letters, digits, symbols and spaces."
        ],
        testCases: [
            { input: "abcabcbb", expectedOutput: "3", isHidden: false },
            { input: "bbbbb", expectedOutput: "1", isHidden: false },
            { input: "pwwkew", expectedOutput: "3", isHidden: true }
        ],
        tags: ["Hash Table", "String", "Sliding Window"],
        referenceSolutions: [
            {
                language: "python",
                code: `def length_of_longest_substring(s):
    char_map = {}
    left = max_length = 0
    for right, char in enumerate(s):
        if char in char_map and char_map[char] >= left:
            left = char_map[char] + 1
        char_map[char] = right
        max_length = max(max_length, right - left + 1)
    return max_length`,
                timeComplexity: "O(n)",
                spaceComplexity: "O(min(m, n))",
                algorithmType: "sliding_window"
            }
        ]
    },
    {
        title: "Container With Most Water",
        difficulty: "Medium",
        description: "You are given an integer array `height` of length `n`. There are `n` vertical lines drawn such that the two endpoints of the `i-th` line are `(i, 0)` and `(i, height[i])`.\n\nFind two lines that together with the x-axis form a container, such that the container contains the most water.\n\nReturn the maximum amount of water a container can store.",
        examples: [
            {
                input: "height = [1,8,6,2,5,4,8,3,7]",
                output: "49",
                explanation: "The max area is between index 1 and 8."
            }
        ],
        constraints: [
            "n == height.length",
            "2 <= n <= 10^5",
            "0 <= height[i] <= 10^4"
        ],
        testCases: [
            { input: "[1,8,6,2,5,4,8,3,7]", expectedOutput: "49", isHidden: false },
            { input: "[1,1]", expectedOutput: "1", isHidden: false }
        ],
        tags: ["Array", "Two Pointers", "Greedy"],
        referenceSolutions: [
            {
                language: "python",
                code: `def max_area(height):
    left, right = 0, len(height) - 1
    max_water = 0
    while left < right:
        width = right - left
        max_water = max(max_water, min(height[left], height[right]) * width)
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    return max_water`,
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)",
                algorithmType: "two_pointers"
            }
        ]
    },
    {
        title: "Best Time to Buy and Sell Stock",
        difficulty: "Easy",
        description: "You are given an array `prices` where `prices[i]` is the price of a given stock on the `i-th` day.\n\nYou want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.\n\nReturn the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.",
        examples: [
            {
                input: "prices = [7,1,5,3,6,4]",
                output: "5",
                explanation: "Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5."
            },
            {
                input: "prices = [7,6,4,3,1]",
                output: "0",
                explanation: "In this case, no transactions are done and the max profit = 0."
            }
        ],
        constraints: [
            "1 <= prices.length <= 10^5",
            "0 <= prices[i] <= 10^4"
        ],
        testCases: [
            { input: "[7,1,5,3,6,4]", expectedOutput: "5", isHidden: false },
            { input: "[7,6,4,3,1]", expectedOutput: "0", isHidden: false }
        ],
        tags: ["Array", "Dynamic Programming"],
        referenceSolutions: [
            {
                language: "python",
                code: `def max_profit(prices):
    min_price = float('inf')
    max_profit = 0
    for price in prices:
        min_price = min(min_price, price)
        max_profit = max(max_profit, price - min_price)
    return max_profit`,
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)",
                algorithmType: "dynamic_programming"
            }
        ]
    }
];

// Combine all problems
const allProblemsData = [...problemsData, ...additionalProblemsData, ...moreProblemsData, ...finalProblemsData, ...extraProblemsData];

async function seedDatabase() {
    try {
        console.log('\n🗑️  Clearing existing data...');
        await Problem.deleteMany({});
        await ReferenceSolution.deleteMany({});
        console.log('✅ Existing data cleared');

        console.log('\n📝 Inserting problems and reference solutions...');

        let problemCount = 0;
        let solutionCount = 0;

        for (const problemData of allProblemsData) {
            // Extract reference solutions
            const referenceSolutions = problemData.referenceSolutions;
            delete problemData.referenceSolutions;

            // Create problem
            const problem = await Problem.create(problemData);
            problemCount++;
            console.log(`   ✓ Created problem: ${problem.title} (${problem.difficulty})`);

            // Create reference solutions for this problem
            for (const refSol of referenceSolutions) {
                await ReferenceSolution.create({
                    problemId: problem._id,
                    language: refSol.language,
                    solutionCode: refSol.code,
                    timeComplexity: refSol.timeComplexity,
                    spaceComplexity: refSol.spaceComplexity,
                    algorithmType: refSol.algorithmType,
                    description: `Optimal ${refSol.language} solution for ${problem.title}`,
                    keyInsights: [
                        `Time complexity: ${refSol.timeComplexity}`,
                        `Space complexity: ${refSol.spaceComplexity}`,
                        `Algorithm: ${refSol.algorithmType}`
                    ],
                    difficulty: problem.difficulty,
                    isOptimal: true
                });
                solutionCount++;
            }
        }

        console.log('\n✅ Database seeding completed successfully!');
        console.log(`📊 Summary:`);
        console.log(`   - Problems created: ${problemCount}`);
        console.log(`   - Reference solutions created: ${solutionCount}`);
        console.log(`   - Difficulty breakdown:`);

        const easyCount = allProblemsData.filter(p => p.difficulty === 'Easy').length;
        const mediumCount = allProblemsData.filter(p => p.difficulty === 'Medium').length;
        const hardCount = allProblemsData.filter(p => p.difficulty === 'Hard').length;

        console.log(`     • Easy: ${easyCount}`);
        console.log(`     • Medium: ${mediumCount}`);
        console.log(`     • Hard: ${hardCount}`);

        console.log('\n🎉 You can now test the Code Accuracy Verification System!');
        console.log('   Visit http://localhost:5174 to see the problems.\n');

        process.exit(0);
    } catch (error) {
        console.error('\n❌ Error seeding database:', error);
        process.exit(1);
    }
}


