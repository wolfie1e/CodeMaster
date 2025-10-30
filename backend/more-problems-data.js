// Additional problems to reach 50+ total

module.exports = [
    {
        title: "Fizz Buzz",
        difficulty: "Easy",
        description: "Given an integer `n`, return a string array `answer` (1-indexed) where:\n- answer[i] == 'FizzBuzz' if i is divisible by 3 and 5.\n- answer[i] == 'Fizz' if i is divisible by 3.\n- answer[i] == 'Buzz' if i is divisible by 5.\n- answer[i] == i (as a string) if none of the above conditions are true.",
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
    },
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
    },
    {
        title: "Roman to Integer",
        difficulty: "Easy",
        description: "Roman numerals are represented by seven different symbols: I, V, X, L, C, D and M. Given a roman numeral, convert it to an integer.",
        examples: [
            { input: 's = "III"', output: "3", explanation: "III = 3." },
            { input: 's = "LVIII"', output: "58", explanation: "L = 50, V= 5, III = 3." },
            { input: 's = "MCMXCIV"', output: "1994", explanation: "M = 1000, CM = 900, XC = 90 and IV = 4." }
        ],
        constraints: ["1 <= s.length <= 15", "s contains only the characters ('I', 'V', 'X', 'L', 'C', 'D', 'M')."],
        testCases: [
            { input: "III", expectedOutput: "3", isHidden: false },
            { input: "LVIII", expectedOutput: "58", isHidden: false },
            { input: "MCMXCIV", expectedOutput: "1994", isHidden: true }
        ],
        tags: ["Hash Table", "Math", "String"],
        referenceSolutions: [{
            language: "python",
            code: `def roman_to_int(s):
    roman = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000}
    result = 0
    for i in range(len(s)):
        if i + 1 < len(s) and roman[s[i]] < roman[s[i + 1]]:
            result -= roman[s[i]]
        else:
            result += roman[s[i]]
    return result`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)",
            algorithmType: "hashing"
        }]
    },
    {
        title: "Longest Common Prefix",
        difficulty: "Easy",
        description: "Write a function to find the longest common prefix string amongst an array of strings. If there is no common prefix, return an empty string \"\".",
        examples: [
            { input: 'strs = ["flower","flow","flight"]', output: '"fl"', explanation: "The longest common prefix is 'fl'." },
            { input: 'strs = ["dog","racecar","car"]', output: '""', explanation: "There is no common prefix." }
        ],
        constraints: ["1 <= strs.length <= 200", "0 <= strs[i].length <= 200"],
        testCases: [
            { input: '["flower","flow","flight"]', expectedOutput: '"fl"', isHidden: false },
            { input: '["dog","racecar","car"]', expectedOutput: '""', isHidden: false }
        ],
        tags: ["String", "Trie"],
        referenceSolutions: [{
            language: "python",
            code: `def longest_common_prefix(strs):
    if not strs:
        return ""
    prefix = strs[0]
    for s in strs[1:]:
        while not s.startswith(prefix):
            prefix = prefix[:-1]
            if not prefix:
                return ""
    return prefix`,
            timeComplexity: "O(S)",
            spaceComplexity: "O(1)",
            algorithmType: "string_processing"
        }]
    },
    {
        title: "Implement strStr()",
        difficulty: "Easy",
        description: "Given two strings `needle` and `haystack`, return the index of the first occurrence of `needle` in `haystack`, or -1 if `needle` is not part of `haystack`.",
        examples: [
            { input: 'haystack = "sadbutsad", needle = "sad"', output: "0", explanation: "'sad' occurs at index 0 and 6." },
            { input: 'haystack = "leetcode", needle = "leeto"', output: "-1", explanation: "'leeto' did not occur in 'leetcode'." }
        ],
        constraints: ["1 <= haystack.length, needle.length <= 10^4"],
        testCases: [
            { input: "sadbutsad\nsad", expectedOutput: "0", isHidden: false },
            { input: "leetcode\nleeto", expectedOutput: "-1", isHidden: false }
        ],
        tags: ["Two Pointers", "String", "String Matching"],
        referenceSolutions: [{
            language: "python",
            code: `def str_str(haystack, needle):
    if not needle:
        return 0
    return haystack.find(needle)`,
            timeComplexity: "O(n * m)",
            spaceComplexity: "O(1)",
            algorithmType: "string_processing"
        }]
    },
    {
        title: "Length of Last Word",
        difficulty: "Easy",
        description: "Given a string `s` consisting of words and spaces, return the length of the last word in the string. A word is a maximal substring consisting of non-space characters only.",
        examples: [
            { input: 's = "Hello World"', output: "5", explanation: "The last word is 'World' with length 5." },
            { input: 's = "   fly me   to   the moon  "', output: "4", explanation: "The last word is 'moon' with length 4." }
        ],
        constraints: ["1 <= s.length <= 10^4", "s consists of only English letters and spaces ' '."],
        testCases: [
            { input: "Hello World", expectedOutput: "5", isHidden: false },
            { input: "   fly me   to   the moon  ", expectedOutput: "4", isHidden: false }
        ],
        tags: ["String"],
        referenceSolutions: [{
            language: "python",
            code: `def length_of_last_word(s):
    return len(s.strip().split()[-1])`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(n)",
            algorithmType: "string_processing"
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
            { input: "1010\n1011", expectedOutput: "10101", isHidden: false }
        ],
        tags: ["Math", "String", "Bit Manipulation", "Simulation"],
        referenceSolutions: [{
            language: "python",
            code: `def add_binary(a, b):
    return bin(int(a, 2) + int(b, 2))[2:]`,
            timeComplexity: "O(max(n, m))",
            spaceComplexity: "O(max(n, m))",
            algorithmType: "math"
        }]
    },
    {
        title: "Sqrt(x)",
        difficulty: "Easy",
        description: "Given a non-negative integer `x`, return the square root of `x` rounded down to the nearest integer. The returned integer should be non-negative as well. You must not use any built-in exponent function or operator.",
        examples: [
            { input: "x = 4", output: "2", explanation: "The square root of 4 is 2." },
            { input: "x = 8", output: "2", explanation: "The square root of 8 is 2.82842..., and since we round it down to the nearest integer, 2 is returned." }
        ],
        constraints: ["0 <= x <= 2^31 - 1"],
        testCases: [
            { input: "4", expectedOutput: "2", isHidden: false },
            { input: "8", expectedOutput: "2", isHidden: false },
            { input: "0", expectedOutput: "0", isHidden: true }
        ],
        tags: ["Math", "Binary Search"],
        referenceSolutions: [{
            language: "python",
            code: `def my_sqrt(x):
    if x < 2:
        return x
    left, right = 1, x // 2
    while left <= right:
        mid = (left + right) // 2
        if mid * mid == x:
            return mid
        elif mid * mid < x:
            left = mid + 1
        else:
            right = mid - 1
    return right`,
            timeComplexity: "O(log n)",
            spaceComplexity: "O(1)",
            algorithmType: "binary_search"
        }]
    },
    {
        title: "Merge Sorted Array",
        difficulty: "Easy",
        description: "You are given two integer arrays `nums1` and `nums2`, sorted in non-decreasing order, and two integers `m` and `n`, representing the number of elements in `nums1` and `nums2` respectively. Merge `nums1` and `nums2` into a single array sorted in non-decreasing order.",
        examples: [
            { input: "nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3", output: "[1,2,2,3,5,6]", explanation: "Merge nums2 into nums1." }
        ],
        constraints: ["nums1.length == m + n", "nums2.length == n", "0 <= m, n <= 200"],
        testCases: [
            { input: "[1,2,3,0,0,0]\n3\n[2,5,6]\n3", expectedOutput: "[1,2,2,3,5,6]", isHidden: false }
        ],
        tags: ["Array", "Two Pointers", "Sorting"],
        referenceSolutions: [{
            language: "python",
            code: `def merge(nums1, m, nums2, n):
    p1, p2, p = m - 1, n - 1, m + n - 1
    while p2 >= 0:
        if p1 >= 0 and nums1[p1] > nums2[p2]:
            nums1[p] = nums1[p1]
            p1 -= 1
        else:
            nums1[p] = nums2[p2]
            p2 -= 1
        p -= 1
    return nums1`,
            timeComplexity: "O(m + n)",
            spaceComplexity: "O(1)",
            algorithmType: "two_pointers"
        }]
    }
];

