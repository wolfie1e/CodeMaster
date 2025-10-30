// MongoDB initialization script for Docker
// This script runs automatically when the MongoDB container starts

// Switch to the codemaster database
db = db.getSiblingDB('codemaster');

// Create collections if they don't exist
db.createCollection('problems');
db.createCollection('submissions');
db.createCollection('users');
db.createCollection('referencesolutions');

// Create indexes
db.problems.createIndex({ title: 1 });
db.problems.createIndex({ difficulty: 1 });
db.problems.createIndex({ tags: 1 });
db.submissions.createIndex({ userId: 1 });
db.submissions.createIndex({ problemId: 1 });
db.submissions.createIndex({ createdAt: -1 });
db.users.createIndex({ email: 1 }, { unique: true });

// Core problems (Two Sum, Add Binary, Min Stack, Fizz Buzz)
const coreProblemData = [
    {
        title: "Two Sum",
        difficulty: "Easy",
        description: "Given an array of integers `nums` and an integer `target`, return the indices of the two numbers that add up to `target`. You may assume that each input has exactly one solution, and you may not use the same element twice.",
        examples: [
            { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "nums[0] + nums[1] == 9, so we return [0, 1]." },
            { input: "nums = [3,2,4], target = 6", output: "[1,2]", explanation: "nums[1] + nums[2] == 6, so we return [1, 2]." }
        ],
        constraints: ["2 <= nums.length <= 10^4", "-10^9 <= nums[i] <= 10^9", "-10^9 <= target <= 10^9"],
        testCases: [
            { input: "[2,7,11,15]\n9", expectedOutput: "[0,1]", isHidden: false },
            { input: "[3,2,4]\n6", expectedOutput: "[1,2]", isHidden: false },
            { input: "[3,3]\n6", expectedOutput: "[0,1]", isHidden: true }
        ],
        tags: ["Array", "Hash Table"],
        referenceSolutions: [{
            language: "python",
            code: `def two_sum(nums, target):
    num_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in num_map:
            return [num_map[complement], i]
        num_map[num] = i
    return []`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(n)",
            algorithmType: "hash_table"
        }]
    },
    {
        title: "Add Binary",
        difficulty: "Easy",
        description: "Given two binary strings `a` and `b`, return their sum as a binary string.",
        examples: [
            { input: 'a = "11", b = "1"', output: '"100"', explanation: "11 + 1 = 100 in binary." },
            { input: 'a = "1010", b = "1011"', output: '"10101"', explanation: "1010 + 1011 = 10101 in binary." }
        ],
        constraints: ["1 <= a.length, b.length <= 10^4", "a and b consist only of '0' or '1' characters."],
        testCases: [
            { input: "11\n1", expectedOutput: "100", isHidden: false },
            { input: "1010\n1011", expectedOutput: "10101", isHidden: false },
            { input: "0\n0", expectedOutput: "0", isHidden: true }
        ],
        tags: ["Math", "String", "Bit Manipulation", "Simulation"],
        referenceSolutions: [{
            language: "python",
            code: `def add_binary(a, b):
    return bin(int(a, 2) + int(b, 2))[2:]`,
            timeComplexity: "O(max(len(a), len(b)))",
            spaceComplexity: "O(max(len(a), len(b)))",
            algorithmType: "math"
        }]
    },
    {
        title: "Min Stack",
        difficulty: "Medium",
        description: "Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.",
        examples: [
            { input: '["MinStack","push","push","push","getMin","pop","top","getMin"]\n[[],[-2],[0],[-3],[],[],[],[]]', output: "[null,null,null,null,-3,null,0,-2]", explanation: "MinStack minStack = new MinStack(); minStack.push(-2); minStack.push(0); minStack.push(-3); minStack.getMin(); // return -3 minStack.pop(); minStack.top(); // return 0 minStack.getMin(); // return -2" }
        ],
        constraints: ["Methods pop, top and getMin operations will always be called on non-empty stacks."],
        testCases: [
            { input: '["MinStack","push","push","push","getMin","pop","top","getMin"]\n[[],[-2],[0],[-3],[],[],[],[]]', expectedOutput: "[null,null,null,null,-3,null,0,-2]", isHidden: false },
            { input: '["MinStack","push","push","getMin"]\n[[],[0],[1],[]]', expectedOutput: "[null,null,null,0]", isHidden: true }
        ],
        tags: ["Stack", "Design"],
        referenceSolutions: [{
            language: "python",
            code: `class MinStack:
    def __init__(self):
        self.stack = []
        self.min_stack = []

    def push(self, val):
        self.stack.append(val)
        if not self.min_stack or val <= self.min_stack[-1]:
            self.min_stack.append(val)

    def pop(self):
        if self.stack[-1] == self.min_stack[-1]:
            self.min_stack.pop()
        self.stack.pop()

    def top(self):
        return self.stack[-1]

    def get_min(self):
        return self.min_stack[-1]`,
            timeComplexity: "O(1) for all operations",
            spaceComplexity: "O(n)",
            algorithmType: "stack"
        }]
    },
    {
        title: "Fizz Buzz",
        difficulty: "Easy",
        description: "Given an integer `n`, return a string array `answer` (1-indexed) where answer[i] == 'FizzBuzz' if i is divisible by 3 and 5, answer[i] == 'Fizz' if i is divisible by 3, answer[i] == 'Buzz' if i is divisible by 5, answer[i] == i (as a string) if none of the above conditions are true.",
        examples: [
            { input: "n = 3", output: '["1","2","Fizz"]', explanation: "Output for n=3." },
            { input: "n = 5", output: '["1","2","Fizz","4","Buzz"]', explanation: "Output for n=5." }
        ],
        constraints: ["1 <= n <= 10^4"],
        testCases: [
            { input: "3", expectedOutput: '["1","2","Fizz"]', isHidden: false },
            { input: "5", expectedOutput: '["1","2","Fizz","4","Buzz"]', isHidden: false },
            { input: "15", expectedOutput: '["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]', isHidden: true }
        ],
        tags: ["Math", "String", "Simulation"],
        referenceSolutions: [{
            language: "python",
            code: `def fizz_buzz(n):
    result = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            result.append("FizzBuzz")
        elif i % 3 == 0:
            result.append("Fizz")
        elif i % 5 == 0:
            result.append("Buzz")
        else:
            result.append(str(i))
    return result`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(n)",
            algorithmType: "math"
        }]
    }
];

// Additional problems from more-problems-data.js
const additionalProblems = [
    {
        title: "Power of Three",
        difficulty: "Easy",
        description: "Given an integer `n`, return `true` if it is a power of three. Otherwise, return `false`. An integer `n` is a power of three, if there exists an integer `x` such that `n == 3^x`.",
        examples: [
            { input: "n = 27", output: "true", explanation: "27 = 3^3" },
            { input: "n = 0", output: "false", explanation: "There is no x where 3^x = 0." }
        ],
        constraints: ["-2^31 <= n <= 2^31 - 1"],
        testCases: [
            { input: "27", expectedOutput: "true", isHidden: false },
            { input: "0", expectedOutput: "false", isHidden: false },
            { input: "9", expectedOutput: "true", isHidden: true }
        ],
        tags: ["Math", "Recursion"],
        referenceSolutions: [{
            language: "python",
            code: `def is_power_of_three(n):
    if n <= 0:
        return False
    while n % 3 == 0:
        n //= 3
    return n == 1`,
            timeComplexity: "O(log n)",
            spaceComplexity: "O(1)",
            algorithmType: "math"
        }]
    },
    {
        title: "Count Primes",
        difficulty: "Medium",
        description: "Given an integer `n`, return the number of prime numbers that are strictly less than `n`.",
        examples: [
            { input: "n = 10", output: "4", explanation: "There are 4 prime numbers less than 10, they are 2, 3, 5, 7." },
            { input: "n = 0", output: "0", explanation: "No primes less than 0." }
        ],
        constraints: ["0 <= n <= 5 * 10^6"],
        testCases: [
            { input: "10", expectedOutput: "4", isHidden: false },
            { input: "0", expectedOutput: "0", isHidden: false },
            { input: "1", expectedOutput: "0", isHidden: true }
        ],
        tags: ["Array", "Math", "Enumeration", "Number Theory"],
        referenceSolutions: [{
            language: "python",
            code: `def count_primes(n):
    if n <= 2:
        return 0
    is_prime = [True] * n
    is_prime[0] = is_prime[1] = False
    for i in range(2, int(n ** 0.5) + 1):
        if is_prime[i]:
            for j in range(i * i, n, i):
                is_prime[j] = False
    return sum(is_prime)`,
            timeComplexity: "O(n log log n)",
            spaceComplexity: "O(n)",
            algorithmType: "math"
        }]
    }
];

// Combine all problems
const problemsData = coreProblemData.concat(additionalProblems);

// Insert problems
db.problems.insertMany(problemsData);

print("✅ MongoDB initialization complete!");
print(`✅ Inserted ${problemsData.length} problems into the database`);
print("✅ Collections and indexes created successfully");

