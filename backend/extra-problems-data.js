// Extra problems to reach 50+ total

module.exports = [
    {
        title: "Happy Number",
        difficulty: "Easy",
        description: "Write an algorithm to determine if a number `n` is happy. A happy number is a number defined by the following process:\n- Starting with any positive integer, replace the number by the sum of the squares of its digits.\n- Repeat the process until the number equals 1 (where it will stay), or it loops endlessly in a cycle which does not include 1.\n- Those numbers for which this process ends in 1 are happy.",
        examples: [
            { input: "n = 19", output: "true", explanation: "1^2 + 9^2 = 82, 8^2 + 2^2 = 68, 6^2 + 8^2 = 100, 1^2 + 0^2 + 0^2 = 1" }
        ],
        constraints: ["1 <= n <= 2^31 - 1"],
        testCases: [
            { input: "19", expectedOutput: "true", isHidden: false },
            { input: "2", expectedOutput: "false", isHidden: false }
        ],
        tags: ["Hash Table", "Math", "Two Pointers"],
        referenceSolutions: [{
            language: "python",
            code: `def is_happy(n):
    seen = set()
    while n != 1 and n not in seen:
        seen.add(n)
        n = sum(int(digit) ** 2 for digit in str(n))
    return n == 1`,
            timeComplexity: "O(log n)",
            spaceComplexity: "O(log n)",
            algorithmType: "hashing"
        }]
    },
    {
        title: "Isomorphic Strings",
        difficulty: "Easy",
        description: "Given two strings `s` and `t`, determine if they are isomorphic. Two strings `s` and `t` are isomorphic if the characters in `s` can be replaced to get `t`. All occurrences of a character must be replaced with another character while preserving the order of characters.",
        examples: [
            { input: 's = "egg", t = "add"', output: "true", explanation: "e maps to a, g maps to d." },
            { input: 's = "foo", t = "bar"', output: "false", explanation: "o cannot map to both a and r." }
        ],
        constraints: ["1 <= s.length <= 5 * 10^4", "t.length == s.length"],
        testCases: [
            { input: "egg\nadd", expectedOutput: "true", isHidden: false },
            { input: "foo\nbar", expectedOutput: "false", isHidden: false }
        ],
        tags: ["Hash Table", "String"],
        referenceSolutions: [{
            language: "python",
            code: `def is_isomorphic(s, t):
    return len(set(zip(s, t))) == len(set(s)) == len(set(t))`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(n)",
            algorithmType: "hashing"
        }]
    },
    {
        title: "Majority Element",
        difficulty: "Easy",
        description: "Given an array `nums` of size `n`, return the majority element. The majority element is the element that appears more than ⌊n / 2⌋ times. You may assume that the majority element always exists in the array.",
        examples: [
            { input: "nums = [3,2,3]", output: "3", explanation: "3 appears 2 times out of 3." },
            { input: "nums = [2,2,1,1,1,2,2]", output: "2", explanation: "2 appears 4 times out of 7." }
        ],
        constraints: ["n == nums.length", "1 <= n <= 5 * 10^4", "-10^9 <= nums[i] <= 10^9"],
        testCases: [
            { input: "[3,2,3]", expectedOutput: "3", isHidden: false },
            { input: "[2,2,1,1,1,2,2]", expectedOutput: "2", isHidden: false }
        ],
        tags: ["Array", "Hash Table", "Divide and Conquer", "Sorting", "Counting"],
        referenceSolutions: [{
            language: "python",
            code: `def majority_element(nums):
    count = 0
    candidate = None
    for num in nums:
        if count == 0:
            candidate = num
        count += (1 if num == candidate else -1)
    return candidate`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)",
            algorithmType: "greedy"
        }]
    },
    {
        title: "Excel Sheet Column Number",
        difficulty: "Easy",
        description: "Given a string `columnTitle` that represents the column title as appears in an Excel sheet, return its corresponding column number. For example: A -> 1, B -> 2, C -> 3, ..., Z -> 26, AA -> 27, AB -> 28, ...",
        examples: [
            { input: 'columnTitle = "A"', output: "1", explanation: "A is the 1st column." },
            { input: 'columnTitle = "AB"', output: "28", explanation: "AB is the 28th column." },
            { input: 'columnTitle = "ZY"', output: "701", explanation: "ZY is the 701st column." }
        ],
        constraints: ["1 <= columnTitle.length <= 7", "columnTitle consists only of uppercase English letters."],
        testCases: [
            { input: "A", expectedOutput: "1", isHidden: false },
            { input: "AB", expectedOutput: "28", isHidden: false },
            { input: "ZY", expectedOutput: "701", isHidden: true }
        ],
        tags: ["Math", "String"],
        referenceSolutions: [{
            language: "python",
            code: `def title_to_number(column_title):
    result = 0
    for char in column_title:
        result = result * 26 + (ord(char) - ord('A') + 1)
    return result`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)",
            algorithmType: "math"
        }]
    },
    {
        title: "Factorial Trailing Zeroes",
        difficulty: "Medium",
        description: "Given an integer `n`, return the number of trailing zeroes in `n!`. Note that `n! = n * (n - 1) * (n - 2) * ... * 3 * 2 * 1`.",
        examples: [
            { input: "n = 3", output: "0", explanation: "3! = 6, no trailing zero." },
            { input: "n = 5", output: "1", explanation: "5! = 120, one trailing zero." },
            { input: "n = 0", output: "0", explanation: "0! = 1, no trailing zero." }
        ],
        constraints: ["0 <= n <= 10^4"],
        testCases: [
            { input: "3", expectedOutput: "0", isHidden: false },
            { input: "5", expectedOutput: "1", isHidden: false },
            { input: "25", expectedOutput: "6", isHidden: true }
        ],
        tags: ["Math"],
        referenceSolutions: [{
            language: "python",
            code: `def trailing_zeroes(n):
    count = 0
    while n > 0:
        n //= 5
        count += n
    return count`,
            timeComplexity: "O(log n)",
            spaceComplexity: "O(1)",
            algorithmType: "math"
        }]
    },
    {
        title: "Reverse Bits",
        difficulty: "Easy",
        description: "Reverse bits of a given 32 bits unsigned integer.",
        examples: [
            { input: "n = 00000010100101000001111010011100", output: "964176192 (00111001011110000010100101000000)", explanation: "Reverse the bits." }
        ],
        constraints: ["The input must be a binary string of length 32"],
        testCases: [
            { input: "00000010100101000001111010011100", expectedOutput: "964176192", isHidden: false },
            { input: "11111111111111111111111111111101", expectedOutput: "3221225471", isHidden: false }
        ],
        tags: ["Divide and Conquer", "Bit Manipulation"],
        referenceSolutions: [{
            language: "python",
            code: `def reverse_bits(n):
    result = 0
    for i in range(32):
        result = (result << 1) | (n & 1)
        n >>= 1
    return result`,
            timeComplexity: "O(1)",
            spaceComplexity: "O(1)",
            algorithmType: "bit_manipulation"
        }]
    },
    {
        title: "Number of 1 Bits",
        difficulty: "Easy",
        description: "Write a function that takes the binary representation of an unsigned integer and returns the number of '1' bits it has (also known as the Hamming weight).",
        examples: [
            { input: "n = 00000000000000000000000000001011", output: "3", explanation: "The input binary string has three '1' bits." },
            { input: "n = 00000000000000000000000010000000", output: "1", explanation: "The input binary string has one '1' bit." }
        ],
        constraints: ["The input must be a binary string of length 32"],
        testCases: [
            { input: "00000000000000000000000000001011", expectedOutput: "3", isHidden: false },
            { input: "00000000000000000000000010000000", expectedOutput: "1", isHidden: false }
        ],
        tags: ["Divide and Conquer", "Bit Manipulation"],
        referenceSolutions: [{
            language: "python",
            code: `def hamming_weight(n):
    count = 0
    while n:
        count += n & 1
        n >>= 1
    return count`,
            timeComplexity: "O(1)",
            spaceComplexity: "O(1)",
            algorithmType: "bit_manipulation"
        }]
    },
    {
        title: "House Robber",
        difficulty: "Medium",
        description: "You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, the only constraint stopping you from robbing each of them is that adjacent houses have security systems connected and it will automatically contact the police if two adjacent houses were broken into on the same night. Given an integer array `nums` representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police.",
        examples: [
            { input: "nums = [1,2,3,1]", output: "4", explanation: "Rob house 1 (money = 1) and then rob house 3 (money = 3). Total = 1 + 3 = 4." },
            { input: "nums = [2,7,9,3,1]", output: "12", explanation: "Rob house 1 (money = 2), rob house 3 (money = 9) and rob house 5 (money = 1). Total = 2 + 9 + 1 = 12." }
        ],
        constraints: ["1 <= nums.length <= 100", "0 <= nums[i] <= 400"],
        testCases: [
            { input: "[1,2,3,1]", expectedOutput: "4", isHidden: false },
            { input: "[2,7,9,3,1]", expectedOutput: "12", isHidden: false }
        ],
        tags: ["Array", "Dynamic Programming"],
        referenceSolutions: [{
            language: "python",
            code: `def rob(nums):
    if not nums:
        return 0
    if len(nums) == 1:
        return nums[0]
    prev2, prev1 = 0, 0
    for num in nums:
        temp = prev1
        prev1 = max(prev2 + num, prev1)
        prev2 = temp
    return prev1`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)",
            algorithmType: "dynamic_programming"
        }]
    },
    {
        title: "Min Stack",
        difficulty: "Medium",
        description: "Design a stack that supports push, pop, top, and retrieving the minimum element in constant time. Implement the MinStack class:\n- MinStack() initializes the stack object.\n- void push(int val) pushes the element val onto the stack.\n- void pop() removes the element on the top of the stack.\n- int top() gets the top element of the stack.\n- int getMin() retrieves the minimum element in the stack.",
        examples: [
            { input: '["MinStack","push","push","push","getMin","pop","top","getMin"]\n[[],[-2],[0],[-3],[],[],[],[]]', output: "[null,null,null,null,-3,null,0,-2]", explanation: "MinStack operations." }
        ],
        constraints: ["-2^31 <= val <= 2^31 - 1", "Methods pop, top and getMin operations will always be called on non-empty stacks."],
        testCases: [
            { input: '["MinStack","push","push","push","getMin","pop","top","getMin"]\n[[],[-2],[0],[-3],[],[],[],[]]', expectedOutput: "[null,null,null,null,-3,null,0,-2]", isHidden: false }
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
        if self.stack.pop() == self.min_stack[-1]:
            self.min_stack.pop()
    
    def top(self):
        return self.stack[-1]
    
    def get_min(self):
        return self.min_stack[-1]`,
            timeComplexity: "O(1)",
            spaceComplexity: "O(n)",
            algorithmType: "stack"
        }]
    }
];

