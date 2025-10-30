// Additional reference solutions for medium and hard problems

const additionalSolutions = {
    'Add Two Numbers': {
        python: {
            code: `def addTwoNumbers(l1, l2):
    """
    Add two numbers represented as linked_lists.
    Time: O(max(m,n)), Space: O(max(m,n))
    """
    dummy = ListNode(0)
    current = dummy
    carry = 0
    
    while l1 or l2 or carry:
        val1 = l1.val if l1 else 0
        val2 = l2.val if l2 else 0
        
        total = val1 + val2 + carry
        carry = total // 10
        digit = total % 10
        
        current.next = ListNode(digit)
        current = current.next
        
        l1 = l1.next if l1 else None
        l2 = l2.next if l2 else None
    
    return dummy.next`,
            timeComplexity: 'O(max(m,n))',
            spaceComplexity: 'O(max(m,n))',
            algorithmType: 'linked_list',
            description: 'Simulate addition with carry, create new linked_list for result'
        },
        java: {
            code: `public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
    /*
     * Add two numbers represented as linked_lists.
     * Time: O(max(m,n)), Space: O(max(m,n))
     */
    ListNode dummy = new ListNode(0);
    ListNode current = dummy;
    int carry = 0;
    
    while (l1 != null || l2 != null || carry != 0) {
        int val1 = (l1 != null) ? l1.val : 0;
        int val2 = (l2 != null) ? l2.val : 0;
        
        int total = val1 + val2 + carry;
        carry = total / 10;
        int digit = total % 10;
        
        current.next = new ListNode(digit);
        current = current.next;
        
        l1 = (l1 != null) ? l1.next : null;
        l2 = (l2 != null) ? l2.next : null;
    }
    
    return dummy.next;
}`,
            timeComplexity: 'O(max(m,n))',
            spaceComplexity: 'O(max(m,n))',
            algorithmType: 'linked_list',
            description: 'Simulate addition with carry, create new linked_list for result'
        },
        cpp: {
            code: `ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {
    /*
     * Add two numbers represented as linked_lists.
     * Time: O(max(m,n)), Space: O(max(m,n))
     */
    ListNode* dummy = new ListNode(0);
    ListNode* current = dummy;
    int carry = 0;
    
    while (l1 || l2 || carry) {
        int val1 = l1 ? l1->val : 0;
        int val2 = l2 ? l2->val : 0;
        
        int total = val1 + val2 + carry;
        carry = total / 10;
        int digit = total % 10;
        
        current->next = new ListNode(digit);
        current = current->next;
        
        l1 = l1 ? l1->next : nullptr;
        l2 = l2 ? l2->next : nullptr;
    }
    
    return dummy->next;
}`,
            timeComplexity: 'O(max(m,n))',
            spaceComplexity: 'O(max(m,n))',
            algorithmType: 'linked_list',
            description: 'Simulate addition with carry, create new linked_list for result'
        },
        c: {
            code: `struct ListNode* addTwoNumbers(struct ListNode* l1, struct ListNode* l2) {
    /*
     * Add two numbers represented as linked_lists.
     * Time: O(max(m,n)), Space: O(max(m,n))
     */
    struct ListNode* dummy = (struct ListNode*)malloc(sizeof(struct ListNode));
    dummy->val = 0;
    dummy->next = NULL;
    struct ListNode* current = dummy;
    int carry = 0;
    
    while (l1 || l2 || carry) {
        int val1 = l1 ? l1->val : 0;
        int val2 = l2 ? l2->val : 0;
        
        int total = val1 + val2 + carry;
        carry = total / 10;
        int digit = total % 10;
        
        current->next = (struct ListNode*)malloc(sizeof(struct ListNode));
        current->next->val = digit;
        current->next->next = NULL;
        current = current->next;
        
        l1 = l1 ? l1->next : NULL;
        l2 = l2 ? l2->next : NULL;
    }
    
    struct ListNode* result = dummy->next;
    free(dummy);
    return result;
}`,
            timeComplexity: 'O(max(m,n))',
            spaceComplexity: 'O(max(m,n))',
            algorithmType: 'linked_list',
            description: 'Simulate addition with carry, create new linked_list for result'
        }
    },
    
    'Longest Substring Without Repeating Characters': {
        python: {
            code: `def lengthOfLongestSubstring(s):
    """
    Find length of longest substring without repeating characters.
    Time: O(n), Space: O(min(m,n)) where m is charset size
    """
    char_map = {}
    left = 0
    max_length = 0
    
    for right in range(len(s)):
        if s[right] in char_map and char_map[s[right]] >= left:
            left = char_map[s[right]] + 1
        
        char_map[s[right]] = right
        max_length = max(max_length, right - left + 1)
    
    return max_length`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(min(m,n))',
            algorithmType: 'sliding_window',
            description: 'Use sliding_window with hash map to track character positions'
        },
        java: {
            code: `public int lengthOfLongestSubstring(String s) {
    /*
     * Find length of longest substring without repeating characters.
     * Time: O(n), Space: O(min(m,n)) where m is charset size
     */
    Map<Character, Integer> charMap = new HashMap<>();
    int left = 0;
    int maxLength = 0;
    
    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);
        if (charMap.containsKey(c) && charMap.get(c) >= left) {
            left = charMap.get(c) + 1;
        }
        
        charMap.put(c, right);
        maxLength = Math.max(maxLength, right - left + 1);
    }
    
    return maxLength;
}`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(min(m,n))',
            algorithmType: 'sliding_window',
            description: 'Use sliding_window with HashMap to track character positions'
        },
        cpp: {
            code: `int lengthOfLongestSubstring(string s) {
    /*
     * Find length of longest substring without repeating characters.
     * Time: O(n), Space: O(min(m,n)) where m is charset size
     */
    unordered_map<char, int> charMap;
    int left = 0;
    int maxLength = 0;
    
    for (int right = 0; right < s.length(); right++) {
        if (charMap.find(s[right]) != charMap.end() && charMap[s[right]] >= left) {
            left = charMap[s[right]] + 1;
        }
        
        charMap[s[right]] = right;
        maxLength = max(maxLength, right - left + 1);
    }
    
    return maxLength;
}`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(min(m,n))',
            algorithmType: 'sliding_window',
            description: 'Use sliding_window with unordered_map to track character positions'
        },
        c: {
            code: `int lengthOfLongestSubstring(char* s) {
    /*
     * Find length of longest substring without repeating characters.
     * Time: O(n), Space: O(1) - using array for ASCII characters
     */
    int charIndex[128];  // ASCII character set
    for (int i = 0; i < 128; i++) {
        charIndex[i] = -1;
    }
    
    int left = 0;
    int maxLength = 0;
    int len = strlen(s);
    
    for (int right = 0; right < len; right++) {
        if (charIndex[s[right]] >= left) {
            left = charIndex[s[right]] + 1;
        }
        
        charIndex[s[right]] = right;
        int currentLength = right - left + 1;
        if (currentLength > maxLength) {
            maxLength = currentLength;
        }
    }
    
    return maxLength;
}`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(1)',
            algorithmType: 'sliding_window',
            description: 'Use sliding_window with array to track character positions (ASCII only)'
        }
    },
    
    'Container With Most Water': {
        python: {
            code: `def maxArea(height):
    """
    Find container that holds most water using two_pointers.
    Time: O(n), Space: O(1)
    """
    left, right = 0, len(height) - 1
    max_area = 0
    
    while left < right:
        # Calculate current area
        width = right - left
        current_height = min(height[left], height[right])
        current_area = width * current_height
        max_area = max(max_area, current_area)
        
        # Move pointer with smaller height
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    
    return max_area`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(1)',
            algorithmType: 'two_pointers',
            description: 'Use two_pointers from both ends, move pointer with smaller height'
        },
        java: {
            code: `public int maxArea(int[] height) {
    /*
     * Find container that holds most water using two_pointers.
     * Time: O(n), Space: O(1)
     */
    int left = 0, right = height.length - 1;
    int maxArea = 0;
    
    while (left < right) {
        // Calculate current area
        int width = right - left;
        int currentHeight = Math.min(height[left], height[right]);
        int currentArea = width * currentHeight;
        maxArea = Math.max(maxArea, currentArea);
        
        // Move pointer with smaller height
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    
    return maxArea;
}`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(1)',
            algorithmType: 'two_pointers',
            description: 'Use two_pointers from both ends, move pointer with smaller height'
        },
        cpp: {
            code: `int maxArea(vector<int>& height) {
    /*
     * Find container that holds most water using two_pointers.
     * Time: O(n), Space: O(1)
     */
    int left = 0, right = height.size() - 1;
    int maxArea = 0;
    
    while (left < right) {
        // Calculate current area
        int width = right - left;
        int currentHeight = min(height[left], height[right]);
        int currentArea = width * currentHeight;
        maxArea = max(maxArea, currentArea);
        
        // Move pointer with smaller height
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    
    return maxArea;
}`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(1)',
            algorithmType: 'two_pointers',
            description: 'Use two_pointers from both ends, move pointer with smaller height'
        },
        c: {
            code: `int maxArea(int* height, int heightSize) {
    /*
     * Find container that holds most water using two_pointers.
     * Time: O(n), Space: O(1)
     */
    int left = 0, right = heightSize - 1;
    int maxArea = 0;
    
    while (left < right) {
        // Calculate current area
        int width = right - left;
        int currentHeight = (height[left] < height[right]) ? height[left] : height[right];
        int currentArea = width * currentHeight;
        if (currentArea > maxArea) {
            maxArea = currentArea;
        }
        
        // Move pointer with smaller height
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    
    return maxArea;
}`,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(1)',
            algorithmType: 'two_pointers',
            description: 'Use two_pointers from both ends, move pointer with smaller height'
        }
    },

    '3Sum': {
        python: {
            code: `def threeSum(nums):
    """
    Find all unique triplets that sum to zero.
    Time: O(n²), Space: O(1) excluding output
    """
    nums.sort()
    result = []

    for i in range(len(nums) - 2):
        # Skip duplicates for first number
        if i > 0 and nums[i] == nums[i-1]:
            continue

        left, right = i + 1, len(nums) - 1

        while left < right:
            current_sum = nums[i] + nums[left] + nums[right]

            if current_sum == 0:
                result.append([nums[i], nums[left], nums[right]])

                # Skip duplicates for second and third numbers
                while left < right and nums[left] == nums[left + 1]:
                    left += 1
                while left < right and nums[right] == nums[right - 1]:
                    right -= 1

                left += 1
                right -= 1
            elif current_sum < 0:
                left += 1
            else:
                right -= 1

    return result`,
            timeComplexity: 'O(n²)',
            spaceComplexity: 'O(1)',
            algorithmType: 'two_pointers',
            description: 'Sort array, use two_pointers for each element to find triplets'
        },
        java: {
            code: `public List<List<Integer>> threeSum(int[] nums) {
    /*
     * Find all unique triplets that sum to zero.
     * Time: O(n²), Space: O(1) excluding output
     */
    Arrays.sort(nums);
    List<List<Integer>> result = new ArrayList<>();

    for (int i = 0; i < nums.length - 2; i++) {
        // Skip duplicates for first number
        if (i > 0 && nums[i] == nums[i-1]) continue;

        int left = i + 1, right = nums.length - 1;

        while (left < right) {
            int sum = nums[i] + nums[left] + nums[right];

            if (sum == 0) {
                result.add(Arrays.asList(nums[i], nums[left], nums[right]));

                // Skip duplicates
                while (left < right && nums[left] == nums[left + 1]) left++;
                while (left < right && nums[right] == nums[right - 1]) right--;

                left++;
                right--;
            } else if (sum < 0) {
                left++;
            } else {
                right--;
            }
        }
    }

    return result;
}`,
            timeComplexity: 'O(n²)',
            spaceComplexity: 'O(1)',
            algorithmType: 'two_pointers',
            description: 'Sort array, use two_pointers for each element to find triplets'
        },
        cpp: {
            code: `vector<vector<int>> threeSum(vector<int>& nums) {
    /*
     * Find all unique triplets that sum to zero.
     * Time: O(n²), Space: O(1) excluding output
     */
    sort(nums.begin(), nums.end());
    vector<vector<int>> result;

    for (int i = 0; i < nums.size() - 2; i++) {
        // Skip duplicates for first number
        if (i > 0 && nums[i] == nums[i-1]) continue;

        int left = i + 1, right = nums.size() - 1;

        while (left < right) {
            int sum = nums[i] + nums[left] + nums[right];

            if (sum == 0) {
                result.push_back({nums[i], nums[left], nums[right]});

                // Skip duplicates
                while (left < right && nums[left] == nums[left + 1]) left++;
                while (left < right && nums[right] == nums[right - 1]) right--;

                left++;
                right--;
            } else if (sum < 0) {
                left++;
            } else {
                right--;
            }
        }
    }

    return result;
}`,
            timeComplexity: 'O(n²)',
            spaceComplexity: 'O(1)',
            algorithmType: 'two_pointers',
            description: 'Sort array, use two_pointers for each element to find triplets'
        },
        c: {
            code: `int compare(const void* a, const void* b) {
    return (*(int*)a - *(int*)b);
}

int** threeSum(int* nums, int numsSize, int* returnSize, int** returnColumnSizes) {
    /*
     * Find all unique triplets that sum to zero.
     * Time: O(n²), Space: O(1) excluding output
     */
    qsort(nums, numsSize, sizeof(int), compare);

    int** result = (int**)malloc(numsSize * numsSize * sizeof(int*));
    *returnColumnSizes = (int*)malloc(numsSize * numsSize * sizeof(int));
    *returnSize = 0;

    for (int i = 0; i < numsSize - 2; i++) {
        // Skip duplicates
        if (i > 0 && nums[i] == nums[i-1]) continue;

        int left = i + 1, right = numsSize - 1;

        while (left < right) {
            int sum = nums[i] + nums[left] + nums[right];

            if (sum == 0) {
                result[*returnSize] = (int*)malloc(3 * sizeof(int));
                result[*returnSize][0] = nums[i];
                result[*returnSize][1] = nums[left];
                result[*returnSize][2] = nums[right];
                (*returnColumnSizes)[*returnSize] = 3;
                (*returnSize)++;

                // Skip duplicates
                while (left < right && nums[left] == nums[left + 1]) left++;
                while (left < right && nums[right] == nums[right - 1]) right--;

                left++;
                right--;
            } else if (sum < 0) {
                left++;
            } else {
                right--;
            }
        }
    }

    return result;
}`,
            timeComplexity: 'O(n²)',
            spaceComplexity: 'O(1)',
            algorithmType: 'two_pointers',
            description: 'Sort array, use two_pointers for each element to find triplets'
        }
    }
};

module.exports = additionalSolutions;
