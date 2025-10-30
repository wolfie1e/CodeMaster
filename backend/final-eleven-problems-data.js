/**
 * Final 11 problems to reach 53 total
 * Classic LeetCode problems covering various topics
 */

module.exports = [
    {
        title: "Two Sum",
        difficulty: "Easy",
        description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
        examples: [
            { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." },
            { input: 'nums = [3,2,4], target = 6', output: '[1,2]', explanation: "Because nums[1] + nums[2] == 6, we return [1, 2]." }
        ],
        constraints: [
            "2 <= nums.length <= 10^4",
            "-10^9 <= nums[i] <= 10^9",
            "-10^9 <= target <= 10^9",
            "Only one valid answer exists."
        ],
        testCases: [
            { input: "[2,7,11,15]\n9", expectedOutput: "[0, 1]", isHidden: false },
            { input: "[3,2,4]\n6", expectedOutput: "[1, 2]", isHidden: false },
            { input: "[3,3]\n6", expectedOutput: "[0, 1]", isHidden: true }
        ],
        tags: ["Array", "Hash Table"],
        referenceSolutions: [{
            language: "python",
            code: `def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(n)",
            algorithmType: "hashing"
        }]
    },
    {
        title: "Valid Parentheses",
        difficulty: "Easy",
        description: "Given a string `s` containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. An input string is valid if: Open brackets must be closed by the same type of brackets. Open brackets must be closed in the correct order.",
        examples: [
            { input: 's = "()"', output: 'true', explanation: "The string is valid." },
            { input: 's = "()[]{}"', output: 'true', explanation: "The string is valid." },
            { input: 's = "(]"', output: 'false', explanation: "The brackets are not closed in the correct order." }
        ],
        constraints: [
            "1 <= s.length <= 10^4",
            "s consists of parentheses only '()[]{}'"
        ],
        testCases: [
            { input: "()", expectedOutput: "True", isHidden: false },
            { input: "()[]{}", expectedOutput: "True", isHidden: false },
            { input: "(]", expectedOutput: "False", isHidden: false },
            { input: "([)]", expectedOutput: "False", isHidden: true },
            { input: "{[]}", expectedOutput: "True", isHidden: true }
        ],
        tags: ["String", "Stack"],
        referenceSolutions: [{
            language: "python",
            code: `def is_valid(s):
    stack = []
    mapping = {')': '(', '}': '{', ']': '['}
    for char in s:
        if char in mapping:
            top = stack.pop() if stack else '#'
            if mapping[char] != top:
                return False
        else:
            stack.append(char)
    return len(stack) == 0`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(n)",
            algorithmType: "stack"
        }]
    },
    {
        title: "Merge Two Sorted Lists",
        difficulty: "Easy",
        description: "You are given the heads of two sorted linked lists `list1` and `list2`. Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists. Return the head of the merged linked list.",
        examples: [
            { input: 'list1 = [1,2,4], list2 = [1,3,4]', output: '[1,1,2,3,4,4]', explanation: "Merge the two sorted lists." },
            { input: 'list1 = [], list2 = []', output: '[]', explanation: "Both lists are empty." }
        ],
        constraints: [
            "The number of nodes in both lists is in the range [0, 50]",
            "-100 <= Node.val <= 100",
            "Both list1 and list2 are sorted in non-decreasing order"
        ],
        testCases: [
            { input: "[1,2,4]\n[1,3,4]", expectedOutput: "[1, 1, 2, 3, 4, 4]", isHidden: false },
            { input: "[]\n[]", expectedOutput: "[]", isHidden: false },
            { input: "[]\n[0]", expectedOutput: "[0]", isHidden: true }
        ],
        tags: ["Linked List", "Recursion"],
        referenceSolutions: [{
            language: "python",
            code: `def merge_two_lists(list1, list2):
    dummy = ListNode(0)
    current = dummy
    while list1 and list2:
        if list1.val < list2.val:
            current.next = list1
            list1 = list1.next
        else:
            current.next = list2
            list2 = list2.next
        current = current.next
    current.next = list1 if list1 else list2
    return dummy.next`,
            timeComplexity: "O(n + m)",
            spaceComplexity: "O(1)",
            algorithmType: "linked_list"
        }]
    },
    {
        title: "Best Time to Buy and Sell Stock",
        difficulty: "Easy",
        description: "You are given an array `prices` where `prices[i]` is the price of a given stock on the ith day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock. Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.",
        examples: [
            { input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: "Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5." },
            { input: 'prices = [7,6,4,3,1]', output: '0', explanation: "In this case, no transactions are done and the max profit = 0." }
        ],
        constraints: [
            "1 <= prices.length <= 10^5",
            "0 <= prices[i] <= 10^4"
        ],
        testCases: [
            { input: "[7,1,5,3,6,4]", expectedOutput: "5", isHidden: false },
            { input: "[7,6,4,3,1]", expectedOutput: "0", isHidden: false },
            { input: "[2,4,1]", expectedOutput: "2", isHidden: true }
        ],
        tags: ["Array", "Dynamic Programming"],
        referenceSolutions: [{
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
        }]
    },
    {
        title: "Valid Palindrome",
        difficulty: "Easy",
        description: "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers. Given a string `s`, return `true` if it is a palindrome, or `false` otherwise.",
        examples: [
            { input: 's = "A man, a plan, a canal: Panama"', output: 'true', explanation: '"amanaplanacanalpanama" is a palindrome.' },
            { input: 's = "race a car"', output: 'false', explanation: '"raceacar" is not a palindrome.' }
        ],
        constraints: [
            "1 <= s.length <= 2 * 10^5",
            "s consists only of printable ASCII characters"
        ],
        testCases: [
            { input: "A man, a plan, a canal: Panama", expectedOutput: "True", isHidden: false },
            { input: "race a car", expectedOutput: "False", isHidden: false },
            { input: " ", expectedOutput: "True", isHidden: true }
        ],
        tags: ["Two Pointers", "String"],
        referenceSolutions: [{
            language: "python",
            code: `def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        while left < right and not s[left].isalnum():
            left += 1
        while left < right and not s[right].isalnum():
            right -= 1
        if s[left].lower() != s[right].lower():
            return False
        left += 1
        right -= 1
    return True`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)",
            algorithmType: "two_pointers"
        }]
    },
    {
        title: "Binary Tree Level Order Traversal",
        difficulty: "Medium",
        description: "Given the `root` of a binary tree, return the level order traversal of its nodes' values. (i.e., from left to right, level by level).",
        examples: [
            { input: 'root = [3,9,20,null,null,15,7]', output: '[[3],[9,20],[15,7]]', explanation: "Level order traversal of the tree." },
            { input: 'root = [1]', output: '[[1]]', explanation: "Single node tree." }
        ],
        constraints: [
            "The number of nodes in the tree is in the range [0, 2000]",
            "-1000 <= Node.val <= 1000"
        ],
        testCases: [
            { input: "[3,9,20,null,null,15,7]", expectedOutput: "[[3], [9, 20], [15, 7]]", isHidden: false },
            { input: "[1]", expectedOutput: "[[1]]", isHidden: false },
            { input: "[]", expectedOutput: "[]", isHidden: true }
        ],
        tags: ["Tree", "Breadth-First Search"],
        referenceSolutions: [{
            language: "python",
            code: `def level_order(root):
    if not root:
        return []
    result = []
    queue = [root]
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.pop(0)
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        result.append(level)
    return result`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(n)",
            algorithmType: "breadth_first_search"
        }]
    },
    {
        title: "3Sum",
        difficulty: "Medium",
        description: "Given an integer array nums, return all the triplets `[nums[i], nums[j], nums[k]]` such that `i != j`, `i != k`, and `j != k`, and `nums[i] + nums[j] + nums[k] == 0`. Notice that the solution set must not contain duplicate triplets.",
        examples: [
            { input: 'nums = [-1,0,1,2,-1,-4]', output: '[[-1,-1,2],[-1,0,1]]', explanation: "The distinct triplets are [-1,0,1] and [-1,-1,2]." },
            { input: 'nums = [0,1,1]', output: '[]', explanation: "The only possible triplet does not sum up to 0." }
        ],
        constraints: [
            "3 <= nums.length <= 3000",
            "-10^5 <= nums[i] <= 10^5"
        ],
        testCases: [
            { input: "[-1,0,1,2,-1,-4]", expectedOutput: "[[-1, -1, 2], [-1, 0, 1]]", isHidden: false },
            { input: "[0,1,1]", expectedOutput: "[]", isHidden: false },
            { input: "[0,0,0]", expectedOutput: "[[0, 0, 0]]", isHidden: true }
        ],
        tags: ["Array", "Two Pointers", "Sorting"],
        referenceSolutions: [{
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
        }]
    },
    {
        title: "Longest Substring Without Repeating Characters",
        difficulty: "Medium",
        description: "Given a string `s`, find the length of the longest substring without repeating characters.",
        examples: [
            { input: 's = "abcabcbb"', output: '3', explanation: 'The answer is "abc", with the length of 3.' },
            { input: 's = "bbbbb"', output: '1', explanation: 'The answer is "b", with the length of 1.' },
            { input: 's = "pwwkew"', output: '3', explanation: 'The answer is "wke", with the length of 3.' }
        ],
        constraints: [
            "0 <= s.length <= 5 * 10^4",
            "s consists of English letters, digits, symbols and spaces"
        ],
        testCases: [
            { input: "abcabcbb", expectedOutput: "3", isHidden: false },
            { input: "bbbbb", expectedOutput: "1", isHidden: false },
            { input: "pwwkew", expectedOutput: "3", isHidden: false },
            { input: "", expectedOutput: "0", isHidden: true }
        ],
        tags: ["Hash Table", "String", "Sliding Window"],
        referenceSolutions: [{
            language: "python",
            code: `def length_of_longest_substring(s):
    char_set = set()
    left = 0
    max_length = 0
    for right in range(len(s)):
        while s[right] in char_set:
            char_set.remove(s[left])
            left += 1
        char_set.add(s[right])
        max_length = max(max_length, right - left + 1)
    return max_length`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(min(n, m))",
            algorithmType: "sliding_window"
        }]
    },
    {
        title: "Container With Most Water",
        difficulty: "Medium",
        description: "You are given an integer array `height` of length `n`. There are `n` vertical lines drawn such that the two endpoints of the `i`th line are `(i, 0)` and `(i, height[i])`. Find two lines that together with the x-axis form a container, such that the container contains the most water. Return the maximum amount of water a container can store.",
        examples: [
            { input: 'height = [1,8,6,2,5,4,8,3,7]', output: '49', explanation: "The vertical lines are at indices 1 and 8, with heights 8 and 7. The area is min(8,7) * (8-1) = 49." },
            { input: 'height = [1,1]', output: '1', explanation: "The area is min(1,1) * (1-0) = 1." }
        ],
        constraints: [
            "n == height.length",
            "2 <= n <= 10^5",
            "0 <= height[i] <= 10^4"
        ],
        testCases: [
            { input: "[1,8,6,2,5,4,8,3,7]", expectedOutput: "49", isHidden: false },
            { input: "[1,1]", expectedOutput: "1", isHidden: false },
            { input: "[4,3,2,1,4]", expectedOutput: "16", isHidden: true }
        ],
        tags: ["Array", "Two Pointers", "Greedy"],
        referenceSolutions: [{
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
        }]
    },
    {
        title: "Coin Change",
        difficulty: "Medium",
        description: "You are given an integer array `coins` representing coins of different denominations and an integer `amount` representing a total amount of money. Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1. You may assume that you have an infinite number of each kind of coin.",
        examples: [
            { input: 'coins = [1,2,5], amount = 11', output: '3', explanation: "11 = 5 + 5 + 1" },
            { input: 'coins = [2], amount = 3', output: '-1', explanation: "Amount 3 cannot be made up with coins of 2." }
        ],
        constraints: [
            "1 <= coins.length <= 12",
            "1 <= coins[i] <= 2^31 - 1",
            "0 <= amount <= 10^4"
        ],
        testCases: [
            { input: "[1,2,5]\n11", expectedOutput: "3", isHidden: false },
            { input: "[2]\n3", expectedOutput: "-1", isHidden: false },
            { input: "[1]\n0", expectedOutput: "0", isHidden: true }
        ],
        tags: ["Array", "Dynamic Programming"],
        referenceSolutions: [{
            language: "python",
            code: `def coin_change(coins, amount):
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    for coin in coins:
        for i in range(coin, amount + 1):
            dp[i] = min(dp[i], dp[i - coin] + 1)
    return dp[amount] if dp[amount] != float('inf') else -1`,
            timeComplexity: "O(amount * n)",
            spaceComplexity: "O(amount)",
            algorithmType: "dynamic_programming"
        }]
    },
    {
        title: "Longest Palindromic Substring",
        difficulty: "Medium",
        description: "Given a string `s`, return the longest palindromic substring in `s`.",
        examples: [
            { input: 's = "babad"', output: '"bab"', explanation: '"aba" is also a valid answer.' },
            { input: 's = "cbbd"', output: '"bb"', explanation: "The longest palindromic substring is bb." }
        ],
        constraints: [
            "1 <= s.length <= 1000",
            "s consist of only digits and English letters"
        ],
        testCases: [
            { input: "babad", expectedOutput: "bab", isHidden: false },
            { input: "cbbd", expectedOutput: "bb", isHidden: false },
            { input: "a", expectedOutput: "a", isHidden: true }
        ],
        tags: ["String", "Dynamic Programming"],
        referenceSolutions: [{
            language: "python",
            code: `def longest_palindrome(s):
    def expand_around_center(left, right):
        while left >= 0 and right < len(s) and s[left] == s[right]:
            left -= 1
            right += 1
        return right - left - 1

    start = 0
    max_len = 0
    for i in range(len(s)):
        len1 = expand_around_center(i, i)
        len2 = expand_around_center(i, i + 1)
        length = max(len1, len2)
        if length > max_len:
            max_len = length
            start = i - (length - 1) // 2
    return s[start:start + max_len]`,
            timeComplexity: "O(n^2)",
            spaceComplexity: "O(1)",
            algorithmType: "string_processing"
        }]
    }
];

