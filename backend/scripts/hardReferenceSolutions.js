// Hard problem reference solutions

const hardSolutions = {
    'Median of Two Sorted Arrays': {
        python: {
            code: `def findMedianSortedArrays(nums1, nums2):
    """
    Find median of two sorted arrays using binary_search.
    Time: O(log(min(m,n))), Space: O(1)
    """
    # Ensure nums1 is the smaller array
    if len(nums1) > len(nums2):
        nums1, nums2 = nums2, nums1
    
    m, n = len(nums1), len(nums2)
    left, right = 0, m
    
    while left <= right:
        partition1 = (left + right) // 2
        partition2 = (m + n + 1) // 2 - partition1
        
        # Handle edge cases
        max_left1 = float('-inf') if partition1 == 0 else nums1[partition1 - 1]
        min_right1 = float('inf') if partition1 == m else nums1[partition1]
        
        max_left2 = float('-inf') if partition2 == 0 else nums2[partition2 - 1]
        min_right2 = float('inf') if partition2 == n else nums2[partition2]
        
        # Check if we found the correct partition
        if max_left1 <= min_right2 and max_left2 <= min_right1:
            # Found the correct partition
            if (m + n) % 2 == 0:
                return (max(max_left1, max_left2) + min(min_right1, min_right2)) / 2
            else:
                return max(max_left1, max_left2)
        elif max_left1 > min_right2:
            # Too far right in nums1
            right = partition1 - 1
        else:
            # Too far left in nums1
            left = partition1 + 1
    
    return 0`,
            timeComplexity: 'O(log(min(m,n)))',
            spaceComplexity: 'O(1)',
            algorithmType: 'binary_search',
            description: 'Use binary_search to partition arrays such that left half has equal elements'
        },
        java: {
            code: `public double findMedianSortedArrays(int[] nums1, int[] nums2) {
    /*
     * Find median of two sorted arrays using binary_search.
     * Time: O(log(min(m,n))), Space: O(1)
     */
    // Ensure nums1 is the smaller array
    if (nums1.length > nums2.length) {
        int[] temp = nums1;
        nums1 = nums2;
        nums2 = temp;
    }
    
    int m = nums1.length, n = nums2.length;
    int left = 0, right = m;
    
    while (left <= right) {
        int partition1 = (left + right) / 2;
        int partition2 = (m + n + 1) / 2 - partition1;
        
        // Handle edge cases
        int maxLeft1 = (partition1 == 0) ? Integer.MIN_VALUE : nums1[partition1 - 1];
        int minRight1 = (partition1 == m) ? Integer.MAX_VALUE : nums1[partition1];
        
        int maxLeft2 = (partition2 == 0) ? Integer.MIN_VALUE : nums2[partition2 - 1];
        int minRight2 = (partition2 == n) ? Integer.MAX_VALUE : nums2[partition2];
        
        // Check if we found the correct partition
        if (maxLeft1 <= minRight2 && maxLeft2 <= minRight1) {
            if ((m + n) % 2 == 0) {
                return (Math.max(maxLeft1, maxLeft2) + Math.min(minRight1, minRight2)) / 2.0;
            } else {
                return Math.max(maxLeft1, maxLeft2);
            }
        } else if (maxLeft1 > minRight2) {
            right = partition1 - 1;
        } else {
            left = partition1 + 1;
        }
    }
    
    return 0;
}`,
            timeComplexity: 'O(log(min(m,n)))',
            spaceComplexity: 'O(1)',
            algorithmType: 'binary_search',
            description: 'Use binary_search to partition arrays such that left half has equal elements'
        },
        cpp: {
            code: `double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
    /*
     * Find median of two sorted arrays using binary_search.
     * Time: O(log(min(m,n))), Space: O(1)
     */
    // Ensure nums1 is the smaller array
    if (nums1.size() > nums2.size()) {
        return findMedianSortedArrays(nums2, nums1);
    }
    
    int m = nums1.size(), n = nums2.size();
    int left = 0, right = m;
    
    while (left <= right) {
        int partition1 = (left + right) / 2;
        int partition2 = (m + n + 1) / 2 - partition1;
        
        // Handle edge cases
        int maxLeft1 = (partition1 == 0) ? INT_MIN : nums1[partition1 - 1];
        int minRight1 = (partition1 == m) ? INT_MAX : nums1[partition1];
        
        int maxLeft2 = (partition2 == 0) ? INT_MIN : nums2[partition2 - 1];
        int minRight2 = (partition2 == n) ? INT_MAX : nums2[partition2];
        
        // Check if we found the correct partition
        if (maxLeft1 <= minRight2 && maxLeft2 <= minRight1) {
            if ((m + n) % 2 == 0) {
                return (max(maxLeft1, maxLeft2) + min(minRight1, minRight2)) / 2.0;
            } else {
                return max(maxLeft1, maxLeft2);
            }
        } else if (maxLeft1 > minRight2) {
            right = partition1 - 1;
        } else {
            left = partition1 + 1;
        }
    }
    
    return 0;
}`,
            timeComplexity: 'O(log(min(m,n)))',
            spaceComplexity: 'O(1)',
            algorithmType: 'binary_search',
            description: 'Use binary_search to partition arrays such that left half has equal elements'
        },
        c: {
            code: `double findMedianSortedArrays(int* nums1, int nums1Size, int* nums2, int nums2Size) {
    /*
     * Find median of two sorted arrays using binary_search.
     * Time: O(log(min(m,n))), Space: O(1)
     */
    // Ensure nums1 is the smaller array
    if (nums1Size > nums2Size) {
        return findMedianSortedArrays(nums2, nums2Size, nums1, nums1Size);
    }
    
    int m = nums1Size, n = nums2Size;
    int left = 0, right = m;
    
    while (left <= right) {
        int partition1 = (left + right) / 2;
        int partition2 = (m + n + 1) / 2 - partition1;
        
        // Handle edge cases
        int maxLeft1 = (partition1 == 0) ? INT_MIN : nums1[partition1 - 1];
        int minRight1 = (partition1 == m) ? INT_MAX : nums1[partition1];
        
        int maxLeft2 = (partition2 == 0) ? INT_MIN : nums2[partition2 - 1];
        int minRight2 = (partition2 == n) ? INT_MAX : nums2[partition2];
        
        // Check if we found the correct partition
        if (maxLeft1 <= minRight2 && maxLeft2 <= minRight1) {
            if ((m + n) % 2 == 0) {
                int maxLeft = (maxLeft1 > maxLeft2) ? maxLeft1 : maxLeft2;
                int minRight = (minRight1 < minRight2) ? minRight1 : minRight2;
                return (maxLeft + minRight) / 2.0;
            } else {
                return (maxLeft1 > maxLeft2) ? maxLeft1 : maxLeft2;
            }
        } else if (maxLeft1 > minRight2) {
            right = partition1 - 1;
        } else {
            left = partition1 + 1;
        }
    }
    
    return 0;
}`,
            timeComplexity: 'O(log(min(m,n)))',
            spaceComplexity: 'O(1)',
            algorithmType: 'binary_search',
            description: 'Use binary_search to partition arrays such that left half has equal elements'
        }
    },
    
    'Regular Expression Matching': {
        python: {
            code: `def isMatch(s, p):
    """
    Regular expression matching with '.' and '*'.
    Time: O(m*n), Space: O(m*n)
    """
    m, n = len(s), len(p)
    
    # dp[i][j] represents if s[0:i] matches p[0:j]
    dp = [[False] * (n + 1) for _ in range(m + 1)]
    
    # Empty pattern matches empty string
    dp[0][0] = True
    
    # Handle patterns like a*, a*b*, a*b*c*
    for j in range(2, n + 1):
        if p[j - 1] == '*':
            dp[0][j] = dp[0][j - 2]
    
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if p[j - 1] == '*':
                # Two cases: use * (match 1+ chars) or don't use * (match 0 chars)
                dp[i][j] = dp[i][j - 2]  # Don't use *
                if p[j - 2] == '.' or p[j - 2] == s[i - 1]:
                    dp[i][j] = dp[i][j] or dp[i - 1][j]  # Use *
            elif p[j - 1] == '.' or p[j - 1] == s[i - 1]:
                dp[i][j] = dp[i - 1][j - 1]
    
    return dp[m][n]`,
            timeComplexity: 'O(m*n)',
            spaceComplexity: 'O(m*n)',
            algorithmType: 'dynamic_programming',
            description: 'Use 2D DP to handle . and * patterns with all possible cases'
        },
        java: {
            code: `public boolean isMatch(String s, String p) {
    /*
     * Regular expression matching with '.' and '*'.
     * Time: O(m*n), Space: O(m*n)
     */
    int m = s.length(), n = p.length();
    
    // dp[i][j] represents if s[0:i] matches p[0:j]
    boolean[][] dp = new boolean[m + 1][n + 1];
    
    // Empty pattern matches empty string
    dp[0][0] = true;
    
    // Handle patterns like a*, a*b*, a*b*c*
    for (int j = 2; j <= n; j++) {
        if (p.charAt(j - 1) == '*') {
            dp[0][j] = dp[0][j - 2];
        }
    }
    
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (p.charAt(j - 1) == '*') {
                // Two cases: use * or don't use *
                dp[i][j] = dp[i][j - 2];  // Don't use *
                if (p.charAt(j - 2) == '.' || p.charAt(j - 2) == s.charAt(i - 1)) {
                    dp[i][j] = dp[i][j] || dp[i - 1][j];  // Use *
                }
            } else if (p.charAt(j - 1) == '.' || p.charAt(j - 1) == s.charAt(i - 1)) {
                dp[i][j] = dp[i - 1][j - 1];
            }
        }
    }
    
    return dp[m][n];
}`,
            timeComplexity: 'O(m*n)',
            spaceComplexity: 'O(m*n)',
            algorithmType: 'dynamic_programming',
            description: 'Use 2D DP to handle . and * patterns with all possible cases'
        },
        cpp: {
            code: `bool isMatch(string s, string p) {
    /*
     * Regular expression matching with '.' and '*'.
     * Time: O(m*n), Space: O(m*n)
     */
    int m = s.length(), n = p.length();
    
    // dp[i][j] represents if s[0:i] matches p[0:j]
    vector<vector<bool>> dp(m + 1, vector<bool>(n + 1, false));
    
    // Empty pattern matches empty string
    dp[0][0] = true;
    
    // Handle patterns like a*, a*b*, a*b*c*
    for (int j = 2; j <= n; j++) {
        if (p[j - 1] == '*') {
            dp[0][j] = dp[0][j - 2];
        }
    }
    
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (p[j - 1] == '*') {
                // Two cases: use * or don't use *
                dp[i][j] = dp[i][j - 2];  // Don't use *
                if (p[j - 2] == '.' || p[j - 2] == s[i - 1]) {
                    dp[i][j] = dp[i][j] || dp[i - 1][j];  // Use *
                }
            } else if (p[j - 1] == '.' || p[j - 1] == s[i - 1]) {
                dp[i][j] = dp[i - 1][j - 1];
            }
        }
    }
    
    return dp[m][n];
}`,
            timeComplexity: 'O(m*n)',
            spaceComplexity: 'O(m*n)',
            algorithmType: 'dynamic_programming',
            description: 'Use 2D DP to handle . and * patterns with all possible cases'
        },
        c: {
            code: `bool isMatch(char* s, char* p) {
    /*
     * Regular expression matching with '.' and '*'.
     * Time: O(m*n), Space: O(m*n)
     */
    int m = strlen(s), n = strlen(p);
    
    // Allocate 2D DP array
    bool** dp = (bool**)malloc((m + 1) * sizeof(bool*));
    for (int i = 0; i <= m; i++) {
        dp[i] = (bool*)calloc(n + 1, sizeof(bool));
    }
    
    // Empty pattern matches empty string
    dp[0][0] = true;
    
    // Handle patterns like a*, a*b*, a*b*c*
    for (int j = 2; j <= n; j++) {
        if (p[j - 1] == '*') {
            dp[0][j] = dp[0][j - 2];
        }
    }
    
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (p[j - 1] == '*') {
                // Two cases: use * or don't use *
                dp[i][j] = dp[i][j - 2];  // Don't use *
                if (p[j - 2] == '.' || p[j - 2] == s[i - 1]) {
                    dp[i][j] = dp[i][j] || dp[i - 1][j];  // Use *
                }
            } else if (p[j - 1] == '.' || p[j - 1] == s[i - 1]) {
                dp[i][j] = dp[i - 1][j - 1];
            }
        }
    }
    
    bool result = dp[m][n];
    
    // Free memory
    for (int i = 0; i <= m; i++) {
        free(dp[i]);
    }
    free(dp);
    
    return result;
}`,
            timeComplexity: 'O(m*n)',
            spaceComplexity: 'O(m*n)',
            algorithmType: 'dynamic_programming',
            description: 'Use 2D DP to handle . and * patterns with all possible cases'
        }
    }
};

module.exports = hardSolutions;
