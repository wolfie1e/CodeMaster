#!/usr/bin/env node

/**
 * Generate Reference Solutions for 10 Selected Problems
 * 
 * This script generates optimal reference solutions for 10 carefully selected problems
 * covering different difficulty levels and algorithm types.
 */

const mongoose = require('mongoose');
const Problem = require('../models/Problem');
const ReferenceSolution = require('../models/ReferenceSolution');
const additionalSolutions = require('./additionalReferenceSolutions');
const hardSolutions = require('./hardReferenceSolutions');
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

// Selected problems for reference solution generation
const selectedProblems = [
    'Two Sum',
    'Reverse Integer', 
    'Palindrome Number',
    'Valid Parentheses',
    'Add Two Numbers',
    'Longest Substring Without Repeating Characters',
    'Container With Most Water',
    '3Sum',
    'Median of Two Sorted Arrays',
    'Regular Expression Matching'
];

// Reference solutions for each problem in all 4 languages
const referenceSolutions = {
    'Two Sum': {
        python: {
            code: `def twoSum(nums, target):
    """
    Find two numbers in array that add up to target.
    Time: O(n), Space: O(n)
    """
    num_map = {}
    
    for i, num in enumerate(nums):
        complement = target - num
        if complement in num_map:
            return [num_map[complement], i]
        num_map[num] = i
    
    return []`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(n)',
            algorithmType: 'hashing',
            description: 'Use hash map to store numbers and their indices, check for complement in O(1) time'
        },
        java: {
            code: `public int[] twoSum(int[] nums, int target) {
    /*
     * Find two numbers in array that add up to target.
     * Time: O(n), Space: O(n)
     */
    Map<Integer, Integer> numMap = new HashMap<>();
    
    for (int i = 0; i < nums.length; i++) {
        int complement = target - nums[i];
        if (numMap.containsKey(complement)) {
            return new int[]{numMap.get(complement), i};
        }
        numMap.put(nums[i], i);
    }
    
    return new int[0];
}`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(n)',
            algorithmType: 'hashing',
            description: 'Use HashMap to store numbers and their indices, check for complement in O(1) time'
        },
        cpp: {
            code: `vector<int> twoSum(vector<int>& nums, int target) {
    /*
     * Find two numbers in array that add up to target.
     * Time: O(n), Space: O(n)
     */
    unordered_map<int, int> numMap;

    for (int i = 0; i < nums.size(); i++) {
        int complement = target - nums[i];
        if (numMap.find(complement) != numMap.end()) {
            return {numMap[complement], i};
        }
        numMap[nums[i]] = i;
    }

    return {};
}`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(n)',
            algorithmType: 'hashing',
            description: 'Use unordered_map to store numbers and their indices, check for complement in O(1) time'
        },
        c: {
            code: `int* twoSum(int* nums, int numsSize, int target, int* returnSize) {
    /*
     * Find two numbers in array that add up to target.
     * Time: O(n²), Space: O(1) - simplified approach for C
     */
    *returnSize = 2;
    int* result = (int*)malloc(2 * sizeof(int));
    
    for (int i = 0; i < numsSize - 1; i++) {
        for (int j = i + 1; j < numsSize; j++) {
            if (nums[i] + nums[j] == target) {
                result[0] = i;
                result[1] = j;
                return result;
            }
        }
    }
    
    *returnSize = 0;
    free(result);
    return NULL;
}`,
            timeComplexity: 'O(n²)',
            spaceComplexity: 'O(1)',
            algorithmType: 'brute_force',
            description: 'Brute force approach checking all pairs (simplified for C without hash table)'
        }
    },
    
    'Valid Parentheses': {
        python: {
            code: `def isValid(s):
    """
    Check if parentheses are valid using stack.
    Time: O(n), Space: O(n)
    """
    stack = []
    mapping = {')': '(', '}': '{', ']': '['}
    
    for char in s:
        if char in mapping:
            if not stack or stack.pop() != mapping[char]:
                return False
        else:
            stack.append(char)
    
    return len(stack) == 0`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(n)',
            algorithmType: 'stack',
            description: 'Use stack to match opening and closing brackets'
        },
        java: {
            code: `public boolean isValid(String s) {
    /*
     * Check if parentheses are valid using stack.
     * Time: O(n), Space: O(n)
     */
    Stack<Character> stack = new Stack<>();
    Map<Character, Character> mapping = new HashMap<>();
    mapping.put(')', '(');
    mapping.put('}', '{');
    mapping.put(']', '[');
    
    for (char c : s.toCharArray()) {
        if (mapping.containsKey(c)) {
            if (stack.isEmpty() || stack.pop() != mapping.get(c)) {
                return false;
            }
        } else {
            stack.push(c);
        }
    }
    
    return stack.isEmpty();
}`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(n)',
            algorithmType: 'stack',
            description: 'Use Stack to match opening and closing brackets'
        },
        cpp: {
            code: `bool isValid(string s) {
    /*
     * Check if parentheses are valid using stack.
     * Time: O(n), Space: O(n)
     */
    stack<char> st;
    unordered_map<char, char> mapping = {
        {')', '('}, {'}', '{'}, {']', '['}
    };

    for (char c : s) {
        if (mapping.find(c) != mapping.end()) {
            if (st.empty() || st.top() != mapping[c]) {
                return false;
            }
            st.pop();
        } else {
            st.push(c);
        }
    }

    return st.empty();
}`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(n)',
            algorithmType: 'stack',
            description: 'Use stack to match opening and closing brackets'
        },
        c: {
            code: `bool isValid(char* s) {
    /*
     * Check if parentheses are valid using array as stack.
     * Time: O(n), Space: O(n)
     */
    int len = strlen(s);
    char stack[len];
    int top = -1;
    
    for (int i = 0; i < len; i++) {
        char c = s[i];
        if (c == '(' || c == '{' || c == '[') {
            stack[++top] = c;
        } else {
            if (top == -1) return false;
            char last = stack[top--];
            if ((c == ')' && last != '(') ||
                (c == '}' && last != '{') ||
                (c == ']' && last != '[')) {
                return false;
            }
        }
    }
    
    return top == -1;
}`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(n)',
            algorithmType: 'stack',
            description: 'Use array as stack to match opening and closing brackets'
        }
    },

    'Reverse Integer': {
        python: {
            code: `def reverse(x):
    """
    Reverse integer with overflow check.
    Time: O(log x), Space: O(1)
    """
    INT_MAX = 2**31 - 1
    INT_MIN = -2**31

    result = 0
    sign = -1 if x < 0 else 1
    x = abs(x)

    while x:
        digit = x % 10
        x //= 10

        # Check overflow before updating result
        if result > (INT_MAX - digit) // 10:
            return 0

        result = result * 10 + digit

    result *= sign
    return result if INT_MIN <= result <= INT_MAX else 0`,
            timeComplexity: 'O(log x)',
            spaceComplexity: 'O(1)',
            algorithmType: 'math',
            description: 'Reverse integer digit by digit with overflow protection'
        },
        java: {
            code: `public int reverse(int x) {
    /*
     * Reverse integer with overflow check.
     * Time: O(log x), Space: O(1)
     */
    int result = 0;

    while (x != 0) {
        int digit = x % 10;
        x /= 10;

        // Check overflow before updating result
        if (result > Integer.MAX_VALUE / 10 ||
            (result == Integer.MAX_VALUE / 10 && digit > 7)) {
            return 0;
        }
        if (result < Integer.MIN_VALUE / 10 ||
            (result == Integer.MIN_VALUE / 10 && digit < -8)) {
            return 0;
        }

        result = result * 10 + digit;
    }

    return result;
}`,
            timeComplexity: 'O(log x)',
            spaceComplexity: 'O(1)',
            algorithmType: 'math',
            description: 'Reverse integer digit by digit with overflow protection'
        },
        cpp: {
            code: `int reverse(int x) {
    /*
     * Reverse integer with overflow check.
     * Time: O(log x), Space: O(1)
     */
    long result = 0;

    while (x != 0) {
        int digit = x % 10;
        x /= 10;
        result = result * 10 + digit;

        // Check overflow
        if (result > INT_MAX || result < INT_MIN) {
            return 0;
        }
    }

    return (int)result;
}`,
            timeComplexity: 'O(log x)',
            spaceComplexity: 'O(1)',
            algorithmType: 'math',
            description: 'Reverse integer digit by digit with overflow protection using long'
        },
        c: {
            code: `int reverse(int x) {
    /*
     * Reverse integer with overflow check.
     * Time: O(log x), Space: O(1)
     */
    long result = 0;

    while (x != 0) {
        int digit = x % 10;
        x /= 10;
        result = result * 10 + digit;

        // Check overflow
        if (result > INT_MAX || result < INT_MIN) {
            return 0;
        }
    }

    return (int)result;
}`,
            timeComplexity: 'O(log x)',
            spaceComplexity: 'O(1)',
            algorithmType: 'math',
            description: 'Reverse integer digit by digit with overflow protection using long'
        }
    },

    'Palindrome Number': {
        python: {
            code: `def isPalindrome(x):
    """
    Check if number is palindrome without converting to string.
    Time: O(log x), Space: O(1)
    """
    if x < 0:
        return False

    original = x
    reversed_num = 0

    while x > 0:
        reversed_num = reversed_num * 10 + x % 10
        x //= 10

    return original == reversed_num`,
            timeComplexity: 'O(log x)',
            spaceComplexity: 'O(1)',
            algorithmType: 'math',
            description: 'Reverse the number and compare with original'
        },
        java: {
            code: `public boolean isPalindrome(int x) {
    /*
     * Check if number is palindrome without converting to string.
     * Time: O(log x), Space: O(1)
     */
    if (x < 0) return false;

    int original = x;
    int reversed = 0;

    while (x > 0) {
        reversed = reversed * 10 + x % 10;
        x /= 10;
    }

    return original == reversed;
}`,
            timeComplexity: 'O(log x)',
            spaceComplexity: 'O(1)',
            algorithmType: 'math',
            description: 'Reverse the number and compare with original'
        },
        cpp: {
            code: `bool isPalindrome(int x) {
    /*
     * Check if number is palindrome without converting to string.
     * Time: O(log x), Space: O(1)
     */
    if (x < 0) return false;

    long original = x;
    long reversed = 0;

    while (x > 0) {
        reversed = reversed * 10 + x % 10;
        x /= 10;
    }

    return original == reversed;
}`,
            timeComplexity: 'O(log x)',
            spaceComplexity: 'O(1)',
            algorithmType: 'math',
            description: 'Reverse the number and compare with original'
        },
        c: {
            code: `bool isPalindrome(int x) {
    /*
     * Check if number is palindrome without converting to string.
     * Time: O(log x), Space: O(1)
     */
    if (x < 0) return false;

    long original = x;
    long reversed = 0;

    while (x > 0) {
        reversed = reversed * 10 + x % 10;
        x /= 10;
    }

    return original == reversed;
}`,
            timeComplexity: 'O(log x)',
            spaceComplexity: 'O(1)',
            algorithmType: 'math',
            description: 'Reverse the number and compare with original'
        }
    },

    // Merge additional solutions
    ...additionalSolutions,
    ...hardSolutions
};

// Generate and save reference solutions
const generateReferenceSolutions = async () => {
    try {
        console.log('🔄 Starting reference solution generation for 10 selected problems...');
        
        let generatedCount = 0;
        let skippedCount = 0;
        
        for (const problemTitle of selectedProblems) {
            console.log(`\n📝 Processing: ${problemTitle}`);
            
            // Find the problem in database
            const problem = await Problem.findOne({ title: problemTitle });
            if (!problem) {
                console.log(`⚠️  Problem "${problemTitle}" not found in database - skipping`);
                skippedCount++;
                continue;
            }
            
            // Check if we have solutions for this problem
            const solutions = referenceSolutions[problemTitle];
            if (!solutions) {
                console.log(`⚠️  No solutions defined for "${problemTitle}" - skipping`);
                skippedCount++;
                continue;
            }
            
            // Generate solutions for each language
            const languages = ['python', 'java', 'cpp', 'c'];
            for (const language of languages) {
                const solution = solutions[language];
                if (!solution) {
                    console.log(`⚠️  No ${language} solution for "${problemTitle}" - skipping`);
                    continue;
                }
                
                // Check if reference solution already exists
                const existingSolution = await ReferenceSolution.findOne({
                    problemId: problem._id,
                    language: language
                });
                
                if (existingSolution) {
                    console.log(`ℹ️  ${language} solution for "${problemTitle}" already exists - updating`);
                    await ReferenceSolution.findByIdAndUpdate(existingSolution._id, {
                        solutionCode: solution.code,
                        timeComplexity: solution.timeComplexity,
                        spaceComplexity: solution.spaceComplexity,
                        algorithmType: solution.algorithmType,
                        description: solution.description,
                        difficulty: problem.difficulty,
                        isOptimal: true,
                        updatedAt: new Date()
                    });
                } else {
                    // Create new reference solution
                    const newSolution = new ReferenceSolution({
                        problemId: problem._id,
                        language: language,
                        solutionCode: solution.code,
                        timeComplexity: solution.timeComplexity,
                        spaceComplexity: solution.spaceComplexity,
                        algorithmType: solution.algorithmType,
                        description: solution.description,
                        difficulty: problem.difficulty,
                        isOptimal: true,
                        keyInsights: [`Optimal ${solution.algorithmType} approach`, `Time complexity: ${solution.timeComplexity}`, `Space complexity: ${solution.spaceComplexity}`],
                        createdBy: 'system'
                    });
                    
                    await newSolution.save();
                    generatedCount++;
                    console.log(`✅ Generated ${language} solution for "${problemTitle}"`);
                }
            }
        }
        
        console.log('\n🎉 Reference solution generation completed!');
        console.log(`📊 Generated: ${generatedCount} new solutions`);
        console.log(`⚠️  Skipped: ${skippedCount} problems`);
        
        // Show summary
        const totalSolutions = await ReferenceSolution.countDocuments();
        console.log(`📈 Total reference solutions in database: ${totalSolutions}`);
        
    } catch (error) {
        console.error('❌ Error generating reference solutions:', error);
    } finally {
        console.log('✅ Database connection closed');
        mongoose.connection.close();
    }
};

// Main execution
const main = async () => {
    await connectDB();
    await generateReferenceSolutions();
};

main();
