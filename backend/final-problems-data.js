// Final set of problems to reach 50+ total

module.exports = [
    {
        title: "Remove Duplicates from Sorted Array",
        difficulty: "Easy",
        description: "Given an integer array `nums` sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. The relative order of the elements should be kept the same. Return the number of unique elements in `nums`.",
        examples: [
            { input: "nums = [1,1,2]", output: "2, nums = [1,2,_]", explanation: "Your function should return k = 2, with the first two elements of nums being 1 and 2 respectively." }
        ],
        constraints: ["1 <= nums.length <= 3 * 10^4", "-100 <= nums[i] <= 100", "nums is sorted in non-decreasing order."],
        testCases: [
            { input: "[1,1,2]", expectedOutput: "2", isHidden: false },
            { input: "[0,0,1,1,1,2,2,3,3,4]", expectedOutput: "5", isHidden: false }
        ],
        tags: ["Array", "Two Pointers"],
        referenceSolutions: [{
            language: "python",
            code: `def remove_duplicates(nums):
    if not nums:
        return 0
    k = 1
    for i in range(1, len(nums)):
        if nums[i] != nums[i - 1]:
            nums[k] = nums[i]
            k += 1
    return k`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)",
            algorithmType: "two_pointers"
        }]
    },
    {
        title: "Remove Element",
        difficulty: "Easy",
        description: "Given an integer array `nums` and an integer `val`, remove all occurrences of `val` in `nums` in-place. The order of the elements may be changed. Return the number of elements in `nums` which are not equal to `val`.",
        examples: [
            { input: "nums = [3,2,2,3], val = 3", output: "2, nums = [2,2,_,_]", explanation: "Your function should return k = 2, with the first two elements of nums being 2." }
        ],
        constraints: ["0 <= nums.length <= 100", "0 <= nums[i] <= 50", "0 <= val <= 100"],
        testCases: [
            { input: "[3,2,2,3]\n3", expectedOutput: "2", isHidden: false },
            { input: "[0,1,2,2,3,0,4,2]\n2", expectedOutput: "5", isHidden: false }
        ],
        tags: ["Array", "Two Pointers"],
        referenceSolutions: [{
            language: "python",
            code: `def remove_element(nums, val):
    k = 0
    for i in range(len(nums)):
        if nums[i] != val:
            nums[k] = nums[i]
            k += 1
    return k`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)",
            algorithmType: "two_pointers"
        }]
    },
    {
        title: "Search Insert Position",
        difficulty: "Easy",
        description: "Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order. You must write an algorithm with O(log n) runtime complexity.",
        examples: [
            { input: "nums = [1,3,5,6], target = 5", output: "2", explanation: "5 is found at index 2." },
            { input: "nums = [1,3,5,6], target = 2", output: "1", explanation: "2 would be inserted at index 1." }
        ],
        constraints: ["1 <= nums.length <= 10^4", "-10^4 <= nums[i] <= 10^4", "nums contains distinct values sorted in ascending order."],
        testCases: [
            { input: "[1,3,5,6]\n5", expectedOutput: "2", isHidden: false },
            { input: "[1,3,5,6]\n2", expectedOutput: "1", isHidden: false },
            { input: "[1,3,5,6]\n7", expectedOutput: "4", isHidden: true }
        ],
        tags: ["Array", "Binary Search"],
        referenceSolutions: [{
            language: "python",
            code: `def search_insert(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return left`,
            timeComplexity: "O(log n)",
            spaceComplexity: "O(1)",
            algorithmType: "binary_search"
        }]
    },
    {
        title: "Maximum Depth of Binary Tree",
        difficulty: "Easy",
        description: "Given the `root` of a binary tree, return its maximum depth. A binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.",
        examples: [
            { input: "root = [3,9,20,null,null,15,7]", output: "3", explanation: "The maximum depth is 3." }
        ],
        constraints: ["The number of nodes in the tree is in the range [0, 10^4].", "-100 <= Node.val <= 100"],
        testCases: [
            { input: "[3,9,20,null,null,15,7]", expectedOutput: "3", isHidden: false },
            { input: "[1,null,2]", expectedOutput: "2", isHidden: false }
        ],
        tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
        referenceSolutions: [{
            language: "python",
            code: `def max_depth(root):
    if not root:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(h)",
            algorithmType: "depth_first_search"
        }]
    },
    {
        title: "Symmetric Tree",
        difficulty: "Easy",
        description: "Given the `root` of a binary tree, check whether it is a mirror of itself (i.e., symmetric around its center).",
        examples: [
            { input: "root = [1,2,2,3,4,4,3]", output: "true", explanation: "The tree is symmetric." },
            { input: "root = [1,2,2,null,3,null,3]", output: "false", explanation: "The tree is not symmetric." }
        ],
        constraints: ["The number of nodes in the tree is in the range [1, 1000].", "-100 <= Node.val <= 100"],
        testCases: [
            { input: "[1,2,2,3,4,4,3]", expectedOutput: "true", isHidden: false },
            { input: "[1,2,2,null,3,null,3]", expectedOutput: "false", isHidden: false }
        ],
        tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
        referenceSolutions: [{
            language: "python",
            code: `def is_symmetric(root):
    def is_mirror(left, right):
        if not left and not right:
            return True
        if not left or not right:
            return False
        return (left.val == right.val and 
                is_mirror(left.left, right.right) and 
                is_mirror(left.right, right.left))
    return is_mirror(root, root)`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(h)",
            algorithmType: "depth_first_search"
        }]
    },
    {
        title: "Invert Binary Tree",
        difficulty: "Easy",
        description: "Given the `root` of a binary tree, invert the tree, and return its root.",
        examples: [
            { input: "root = [4,2,7,1,3,6,9]", output: "[4,7,2,9,6,3,1]", explanation: "Invert the binary tree." }
        ],
        constraints: ["The number of nodes in the tree is in the range [0, 100].", "-100 <= Node.val <= 100"],
        testCases: [
            { input: "[4,2,7,1,3,6,9]", expectedOutput: "[4,7,2,9,6,3,1]", isHidden: false },
            { input: "[2,1,3]", expectedOutput: "[2,3,1]", isHidden: false }
        ],
        tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
        referenceSolutions: [{
            language: "python",
            code: `def invert_tree(root):
    if not root:
        return None
    root.left, root.right = invert_tree(root.right), invert_tree(root.left)
    return root`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(h)",
            algorithmType: "depth_first_search"
        }]
    },
    {
        title: "Path Sum",
        difficulty: "Easy",
        description: "Given the `root` of a binary tree and an integer `targetSum`, return `true` if the tree has a root-to-leaf path such that adding up all the values along the path equals `targetSum`.",
        examples: [
            { input: "root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22", output: "true", explanation: "The path 5->4->11->2 sums to 22." }
        ],
        constraints: ["The number of nodes in the tree is in the range [0, 5000].", "-1000 <= Node.val <= 1000", "-1000 <= targetSum <= 1000"],
        testCases: [
            { input: "[5,4,8,11,null,13,4,7,2,null,null,null,1]\n22", expectedOutput: "true", isHidden: false },
            { input: "[1,2,3]\n5", expectedOutput: "false", isHidden: false }
        ],
        tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
        referenceSolutions: [{
            language: "python",
            code: `def has_path_sum(root, target_sum):
    if not root:
        return False
    if not root.left and not root.right:
        return root.val == target_sum
    return (has_path_sum(root.left, target_sum - root.val) or 
            has_path_sum(root.right, target_sum - root.val))`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(h)",
            algorithmType: "depth_first_search"
        }]
    },
    {
        title: "Linked List Cycle",
        difficulty: "Easy",
        description: "Given `head`, the head of a linked list, determine if the linked list has a cycle in it. There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the `next` pointer.",
        examples: [
            { input: "head = [3,2,0,-4], pos = 1", output: "true", explanation: "There is a cycle in the linked list, where the tail connects to the 1st node (0-indexed)." }
        ],
        constraints: ["The number of the nodes in the list is in the range [0, 10^4].", "-10^5 <= Node.val <= 10^5"],
        testCases: [
            { input: "[3,2,0,-4]\n1", expectedOutput: "true", isHidden: false },
            { input: "[1,2]\n0", expectedOutput: "true", isHidden: false },
            { input: "[1]\n-1", expectedOutput: "false", isHidden: true }
        ],
        tags: ["Hash Table", "Linked List", "Two Pointers"],
        referenceSolutions: [{
            language: "python",
            code: `def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            return True
    return False`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)",
            algorithmType: "two_pointers"
        }]
    },
    {
        title: "Reverse Linked List",
        difficulty: "Easy",
        description: "Given the `head` of a singly linked list, reverse the list, and return the reversed list.",
        examples: [
            { input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]", explanation: "Reverse the linked list." }
        ],
        constraints: ["The number of nodes in the list is the range [0, 5000].", "-5000 <= Node.val <= 5000"],
        testCases: [
            { input: "[1,2,3,4,5]", expectedOutput: "[5,4,3,2,1]", isHidden: false },
            { input: "[1,2]", expectedOutput: "[2,1]", isHidden: false },
            { input: "[]", expectedOutput: "[]", isHidden: true }
        ],
        tags: ["Linked List", "Recursion"],
        referenceSolutions: [{
            language: "python",
            code: `def reverse_list(head):
    prev = None
    curr = head
    while curr:
        next_temp = curr.next
        curr.next = prev
        prev = curr
        curr = next_temp
    return prev`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(1)",
            algorithmType: "linked_list"
        }]
    },
    {
        title: "Palindrome Linked List",
        difficulty: "Easy",
        description: "Given the `head` of a singly linked list, return `true` if it is a palindrome or `false` otherwise.",
        examples: [
            { input: "head = [1,2,2,1]", output: "true", explanation: "The linked list is a palindrome." },
            { input: "head = [1,2]", output: "false", explanation: "The linked list is not a palindrome." }
        ],
        constraints: ["The number of nodes in the list is in the range [1, 10^5].", "0 <= Node.val <= 9"],
        testCases: [
            { input: "[1,2,2,1]", expectedOutput: "true", isHidden: false },
            { input: "[1,2]", expectedOutput: "false", isHidden: false }
        ],
        tags: ["Linked List", "Two Pointers", "Stack", "Recursion"],
        referenceSolutions: [{
            language: "python",
            code: `def is_palindrome(head):
    vals = []
    while head:
        vals.append(head.val)
        head = head.next
    return vals == vals[::-1]`,
            timeComplexity: "O(n)",
            spaceComplexity: "O(n)",
            algorithmType: "linked_list"
        }]
    }
];

