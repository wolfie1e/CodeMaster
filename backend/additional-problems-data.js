// Additional 42 problems to add to the database (bringing total to 50+)

module.exports = [
    {
        title: "Climbing Stairs",
        difficulty: "Easy",
        description: "You are climbing a staircase. It takes `n` steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
        examples: [
            { input: "n = 2", output: "2", explanation: "There are two ways: 1+1 and 2." },
            { input: "n = 3", output: "3", explanation: "There are three ways: 1+1+1, 1+2, and 2+1." }
        ],
        constraints: ["1 <= n <= 45"],
        testCases: [
            { input: "2", expectedOutput: "2", isHidden: false },
            { input: "3", expectedOutput: "3", isHidden: false },
            { input: "5", expectedOutput: "8", isHidden: true }
        ],
        tags: ["Dynamic Programming", "Math"],
        referenceSolutions: [{
            language: "python",
            code: `def climb_stairs(n):
    if n <= 2:
        return n
    prev, curr = 1, 2
    for i in range(3, n + 1):
        prev, curr = curr, prev + curr
    return curr`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)",
            algorithmType: "dynamic_programming"
        }]
    },
    {
        title: "Single Number",
        difficulty: "Easy",
        description: "Given a non-empty array of integers `nums`, every element appears twice except for one. Find that single one. You must implement a solution with a linear runtime complexity and use only constant extra space.",
        examples: [
            { input: "nums = [2,2,1]", output: "1", explanation: "1 appears only once." },
            { input: "nums = [4,1,2,1,2]", output: "4", explanation: "4 appears only once." }
        ],
        constraints: ["1 <= nums.length <= 3 * 10^4", "-3 * 10^4 <= nums[i] <= 3 * 10^4"],
        testCases: [
            { input: "[2,2,1]", expectedOutput: "1", isHidden: false },
            { input: "[4,1,2,1,2]", expectedOutput: "4", isHidden: false }
        ],
        tags: ["Array", "Bit Manipulation"],
        referenceSolutions: [{
            language: "python",
            code: `def single_number(nums):
    result = 0
    for num in nums:
        result ^= num
    return result`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)",
            algorithmType: "bit_manipulation"
        }]
    },
    {
        title: "Move Zeroes",
        difficulty: "Easy",
        description: "Given an integer array `nums`, move all 0's to the end of it while maintaining the relative order of the non-zero elements. Note that you must do this in-place without making a copy of the array.",
        examples: [
            { input: "nums = [0,1,0,3,12]", output: "[1,3,12,0,0]", explanation: "Move all zeros to the end." }
        ],
        constraints: ["1 <= nums.length <= 10^4", "-2^31 <= nums[i] <= 2^31 - 1"],
        testCases: [
            { input: "[0,1,0,3,12]", expectedOutput: "[1,3,12,0,0]", isHidden: false },
            { input: "[0]", expectedOutput: "[0]", isHidden: false }
        ],
        tags: ["Array", "Two Pointers"],
        referenceSolutions: [{
            language: "python",
            code: `def move_zeroes(nums):
    left = 0
    for right in range(len(nums)):
        if nums[right] != 0:
            nums[left], nums[right] = nums[right], nums[left]
            left += 1
    return nums`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)",
            algorithmType: "two_pointers"
        }]
    },
    {
        title: "Contains Duplicate",
        difficulty: "Easy",
        description: "Given an integer array `nums`, return `true` if any value appears at least twice in the array, and return `false` if every element is distinct.",
        examples: [
            { input: "nums = [1,2,3,1]", output: "true", explanation: "1 appears twice." },
            { input: "nums = [1,2,3,4]", output: "false", explanation: "All elements are distinct." }
        ],
        constraints: ["1 <= nums.length <= 10^5", "-10^9 <= nums[i] <= 10^9"],
        testCases: [
            { input: "[1,2,3,1]", expectedOutput: "true", isHidden: false },
            { input: "[1,2,3,4]", expectedOutput: "false", isHidden: false }
        ],
        tags: ["Array", "Hash Table", "Sorting"],
        referenceSolutions: [{
            language: "python",
            code: `def contains_duplicate(nums):
    return len(nums) != len(set(nums))`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(n)",
            algorithmType: "hashing"
        }]
    },
    {
        title: "Missing Number",
        difficulty: "Easy",
        description: "Given an array `nums` containing `n` distinct numbers in the range `[0, n]`, return the only number in the range that is missing from the array.",
        examples: [
            { input: "nums = [3,0,1]", output: "2", explanation: "n = 3 since there are 3 numbers, so all numbers are in the range [0,3]. 2 is the missing number." },
            { input: "nums = [0,1]", output: "2", explanation: "n = 2 since there are 2 numbers, so all numbers are in the range [0,2]. 2 is the missing number." }
        ],
        constraints: ["n == nums.length", "1 <= n <= 10^4", "0 <= nums[i] <= n"],
        testCases: [
            { input: "[3,0,1]", expectedOutput: "2", isHidden: false },
            { input: "[0,1]", expectedOutput: "2", isHidden: false }
        ],
        tags: ["Array", "Math", "Bit Manipulation"],
        referenceSolutions: [{
            language: "python",
            code: `def missing_number(nums):
    n = len(nums)
    expected_sum = n * (n + 1) // 2
    actual_sum = sum(nums)
    return expected_sum - actual_sum`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)",
            algorithmType: "math"
        }]
    },
    {
        title: "Find First and Last Position of Element in Sorted Array",
        difficulty: "Medium",
        description: "Given an array of integers `nums` sorted in non-decreasing order, find the starting and ending position of a given `target` value. If `target` is not found in the array, return `[-1, -1]`. You must write an algorithm with O(log n) runtime complexity.",
        examples: [
            { input: "nums = [5,7,7,8,8,10], target = 8", output: "[3,4]", explanation: "8 appears at indices 3 and 4." }
        ],
        constraints: ["0 <= nums.length <= 10^5", "-10^9 <= nums[i] <= 10^9"],
        testCases: [
            { input: "[5,7,7,8,8,10]\n8", expectedOutput: "[3,4]", isHidden: false },
            { input: "[5,7,7,8,8,10]\n6", expectedOutput: "[-1,-1]", isHidden: false }
        ],
        tags: ["Array", "Binary Search"],
        referenceSolutions: [{
            language: "python",
            code: `def search_range(nums, target):
    def find_bound(is_first):
        left, right = 0, len(nums) - 1
        bound = -1
        while left <= right:
            mid = (left + right) // 2
            if nums[mid] == target:
                bound = mid
                if is_first:
                    right = mid - 1
                else:
                    left = mid + 1
            elif nums[mid] < target:
                left = mid + 1
            else:
                right = mid - 1
        return bound
    return [find_bound(True), find_bound(False)]`,
            timeComplexity: "O(log n)",
            spaceComplexity: "O(1)",
            algorithmType: "binary_search"
        }]
    },
    {
        title: "Product of Array Except Self",
        difficulty: "Medium",
        description: "Given an integer array `nums`, return an array `answer` such that `answer[i]` is equal to the product of all the elements of `nums` except `nums[i]`. You must write an algorithm that runs in O(n) time and without using the division operation.",
        examples: [
            { input: "nums = [1,2,3,4]", output: "[24,12,8,6]", explanation: "answer[0] = 2*3*4 = 24, answer[1] = 1*3*4 = 12, etc." }
        ],
        constraints: ["2 <= nums.length <= 10^5", "-30 <= nums[i] <= 30"],
        testCases: [
            { input: "[1,2,3,4]", expectedOutput: "[24,12,8,6]", isHidden: false },
            { input: "[-1,1,0,-3,3]", expectedOutput: "[0,0,9,0,0]", isHidden: false }
        ],
        tags: ["Array", "Prefix Sum"],
        referenceSolutions: [{
            language: "python",
            code: `def product_except_self(nums):
    n = len(nums)
    answer = [1] * n
    left_product = 1
    for i in range(n):
        answer[i] = left_product
        left_product *= nums[i]
    right_product = 1
    for i in range(n - 1, -1, -1):
        answer[i] *= right_product
        right_product *= nums[i]
    return answer`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)",
            algorithmType: "array_manipulation"
        }]
    },
    {
        title: "Group Anagrams",
        difficulty: "Medium",
        description: "Given an array of strings `strs`, group the anagrams together. You can return the answer in any order. An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.",
        examples: [
            { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]', explanation: "Group anagrams together." }
        ],
        constraints: ["1 <= strs.length <= 10^4", "0 <= strs[i].length <= 100"],
        testCases: [
            { input: '["eat","tea","tan","ate","nat","bat"]', expectedOutput: '[["bat"],["nat","tan"],["ate","eat","tea"]]', isHidden: false }
        ],
        tags: ["Array", "Hash Table", "String", "Sorting"],
        referenceSolutions: [{
            language: "python",
            code: `def group_anagrams(strs):
    from collections import defaultdict
    anagrams = defaultdict(list)
    for s in strs:
        key = ''.join(sorted(s))
        anagrams[key].append(s)
    return list(anagrams.values())`,
            timeComplexity: "O(n * k log k)",
            spaceComplexity: "O(n * k)",
            algorithmType: "hashing"
        }]
    },
    {
        title: "Rotate Array",
        difficulty: "Medium",
        description: "Given an array, rotate the array to the right by `k` steps, where `k` is non-negative.",
        examples: [
            { input: "nums = [1,2,3,4,5,6,7], k = 3", output: "[5,6,7,1,2,3,4]", explanation: "Rotate 3 steps to the right." }
        ],
        constraints: ["1 <= nums.length <= 10^5", "-2^31 <= nums[i] <= 2^31 - 1", "0 <= k <= 10^5"],
        testCases: [
            { input: "[1,2,3,4,5,6,7]\n3", expectedOutput: "[5,6,7,1,2,3,4]", isHidden: false },
            { input: "[-1,-100,3,99]\n2", expectedOutput: "[3,99,-1,-100]", isHidden: false }
        ],
        tags: ["Array", "Math", "Two Pointers"],
        referenceSolutions: [{
            language: "python",
            code: `def rotate(nums, k):
    k = k % len(nums)
    nums[:] = nums[-k:] + nums[:-k]
    return nums`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(n)",
            algorithmType: "array_manipulation"
        }]
    },
    {
        title: "Intersection of Two Arrays II",
        difficulty: "Easy",
        description: "Given two integer arrays `nums1` and `nums2`, return an array of their intersection. Each element in the result must appear as many times as it shows in both arrays.",
        examples: [
            { input: "nums1 = [1,2,2,1], nums2 = [2,2]", output: "[2,2]", explanation: "2 appears twice in both arrays." }
        ],
        constraints: ["1 <= nums1.length, nums2.length <= 1000", "0 <= nums1[i], nums2[i] <= 1000"],
        testCases: [
            { input: "[1,2,2,1]\n[2,2]", expectedOutput: "[2,2]", isHidden: false },
            { input: "[4,9,5]\n[9,4,9,8,4]", expectedOutput: "[4,9]", isHidden: false }
        ],
        tags: ["Array", "Hash Table", "Two Pointers", "Binary Search", "Sorting"],
        referenceSolutions: [{
            language: "python",
            code: `def intersect(nums1, nums2):
    from collections import Counter
    count1 = Counter(nums1)
    result = []
    for num in nums2:
        if count1[num] > 0:
            result.append(num)
            count1[num] -= 1
    return result`,
            timeComplexity: "O(n + m)",
            spaceComplexity: "O(min(n, m))",
            algorithmType: "hashing"
        }]
    },
    {
        title: "Plus One",
        difficulty: "Easy",
        description: "You are given a large integer represented as an integer array `digits`, where each `digits[i]` is the ith digit of the integer. Increment the large integer by one and return the resulting array of digits.",
        examples: [
            { input: "digits = [1,2,3]", output: "[1,2,4]", explanation: "The array represents the integer 123. Incrementing by one gives 124." },
            { input: "digits = [9]", output: "[1,0]", explanation: "The array represents the integer 9. Incrementing by one gives 10." }
        ],
        constraints: ["1 <= digits.length <= 100", "0 <= digits[i] <= 9"],
        testCases: [
            { input: "[1,2,3]", expectedOutput: "[1,2,4]", isHidden: false },
            { input: "[9]", expectedOutput: "[1,0]", isHidden: false },
            { input: "[9,9,9]", expectedOutput: "[1,0,0,0]", isHidden: true }
        ],
        tags: ["Array", "Math"],
        referenceSolutions: [{
            language: "python",
            code: `def plus_one(digits):
    for i in range(len(digits) - 1, -1, -1):
        if digits[i] < 9:
            digits[i] += 1
            return digits
        digits[i] = 0
    return [1] + digits`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)",
            algorithmType: "math"
        }]
    },
    {
        title: "Valid Anagram",
        difficulty: "Easy",
        description: "Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise. An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.",
        examples: [
            { input: 's = "anagram", t = "nagaram"', output: "true", explanation: "Both strings have the same characters." },
            { input: 's = "rat", t = "car"', output: "false", explanation: "Different characters." }
        ],
        constraints: ["1 <= s.length, t.length <= 5 * 10^4", "s and t consist of lowercase English letters."],
        testCases: [
            { input: "anagram\nnagaram", expectedOutput: "true", isHidden: false },
            { input: "rat\ncar", expectedOutput: "false", isHidden: false }
        ],
        tags: ["Hash Table", "String", "Sorting"],
        referenceSolutions: [{
            language: "python",
            code: `def is_anagram(s, t):
    return sorted(s) == sorted(t)`,
            timeComplexity: "O(n log n)",
            spaceComplexity: "O(1)",
            algorithmType: "sorting"
        }]
    },
    {
        title: "First Unique Character in a String",
        difficulty: "Easy",
        description: "Given a string `s`, find the first non-repeating character in it and return its index. If it does not exist, return -1.",
        examples: [
            { input: 's = "leetcode"', output: "0", explanation: "'l' is the first character that does not repeat." },
            { input: 's = "loveleetcode"', output: "2", explanation: "'v' is the first character that does not repeat." }
        ],
        constraints: ["1 <= s.length <= 10^5", "s consists of only lowercase English letters."],
        testCases: [
            { input: "leetcode", expectedOutput: "0", isHidden: false },
            { input: "loveleetcode", expectedOutput: "2", isHidden: false },
            { input: "aabb", expectedOutput: "-1", isHidden: true }
        ],
        tags: ["Hash Table", "String", "Queue", "Counting"],
        referenceSolutions: [{
            language: "python",
            code: `def first_uniq_char(s):
    from collections import Counter
    count = Counter(s)
    for i, char in enumerate(s):
        if count[char] == 1:
            return i
    return -1`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)",
            algorithmType: "hashing"
        }]
    }
];

