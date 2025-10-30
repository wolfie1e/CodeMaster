/**
 * Comprehensive Test Suite for Code Similarity Analysis System
 * 
 * This test suite validates the similarity analysis engine with known code pairs
 * and ensures performance meets requirements (analysis completes within 2 seconds).
 */

const axios = require('axios');
const { performance } = require('perf_hooks');

// Test configuration
const API_BASE_URL = 'http://localhost:5000/api';
const TEST_TIMEOUT = 2000; // 2 seconds max per analysis

// Test data: Known code pairs with expected similarity ranges
const testCases = [
    {
        name: "Identical Code",
        userCode: `def two_sum(nums, target):
    hash_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in hash_map:
            return [hash_map[complement], i]
        hash_map[num] = i
    return []`,
        referenceCode: `def two_sum(nums, target):
    hash_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in hash_map:
            return [hash_map[complement], i]
        hash_map[num] = i
    return []`,
        language: "python",
        expectedSimilarity: { min: 95, max: 100 },
        description: "Identical code should have very high similarity"
    },
    {
        name: "Same Algorithm, Different Variable Names",
        userCode: `def two_sum(numbers, goal):
    lookup = {}
    for index, value in enumerate(numbers):
        diff = goal - value
        if diff in lookup:
            return [lookup[diff], index]
        lookup[value] = index
    return []`,
        referenceCode: `def two_sum(nums, target):
    hash_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in hash_map:
            return [hash_map[complement], i]
        hash_map[num] = i
    return []`,
        language: "python",
        expectedSimilarity: { min: 80, max: 95 },
        description: "Same algorithm with different variable names should have high similarity"
    },
    {
        name: "Different Algorithm, Same Problem",
        userCode: `def two_sum(nums, target):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []`,
        referenceCode: `def two_sum(nums, target):
    hash_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in hash_map:
            return [hash_map[complement], i]
        hash_map[num] = i
    return []`,
        language: "python",
        expectedSimilarity: { min: 30, max: 60 },
        description: "Different algorithms (brute force vs hash map) should have moderate similarity"
    },
    {
        name: "Cross-Language Similarity (Python vs Java)",
        userCode: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
        referenceCode: `public int binarySearch(int[] arr, int target) {
    int left = 0, right = arr.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return -1;
}`,
        language: "python",
        expectedSimilarity: { min: 60, max: 85 },
        description: "Same algorithm in different languages should have good structural similarity"
    },
    {
        name: "Complex Data Structure Usage",
        userCode: `from collections import defaultdict, deque

def group_anagrams(strs):
    groups = defaultdict(list)
    for s in strs:
        key = ''.join(sorted(s))
        groups[key].append(s)
    return list(groups.values())`,
        referenceCode: `from collections import defaultdict

def group_anagrams(strs):
    anagram_map = defaultdict(list)
    for string in strs:
        sorted_chars = ''.join(sorted(string))
        anagram_map[sorted_chars].append(string)
    return list(anagram_map.values())`,
        language: "python",
        expectedSimilarity: { min: 75, max: 90 },
        description: "Similar data structure usage should have high similarity"
    },
    {
        name: "Performance Test - Large Code File",
        userCode: `def complex_algorithm(data):
    # Large code file simulation
    result = []
    cache = {}
    
    def helper(item, depth):
        if depth > 100:
            return None
        
        if item in cache:
            return cache[item]
        
        processed = []
        for i in range(len(item)):
            if i % 2 == 0:
                processed.append(item[i] * 2)
            else:
                processed.append(item[i] + 1)
        
        # More complex processing
        for j in range(10):
            temp = []
            for k in range(len(processed)):
                if k < len(processed) - 1:
                    temp.append(processed[k] + processed[k + 1])
                else:
                    temp.append(processed[k])
            processed = temp
        
        cache[item] = processed
        return processed
    
    for data_item in data:
        result.append(helper(data_item, 0))
    
    return result`,
        referenceCode: `def complex_algorithm(data):
    # Reference implementation
    results = []
    memo = {}
    
    def process_item(item, level):
        if level > 100:
            return None
        
        if item in memo:
            return memo[item]
        
        transformed = []
        for index in range(len(item)):
            if index % 2 == 0:
                transformed.append(item[index] * 2)
            else:
                transformed.append(item[index] + 1)
        
        # Complex transformation
        for iteration in range(10):
            new_data = []
            for pos in range(len(transformed)):
                if pos < len(transformed) - 1:
                    new_data.append(transformed[pos] + transformed[pos + 1])
                else:
                    new_data.append(transformed[pos])
            transformed = new_data
        
        memo[item] = transformed
        return transformed
    
    for item in data:
        results.append(process_item(item, 0))
    
    return results`,
        language: "python",
        expectedSimilarity: { min: 70, max: 90 },
        description: "Large code files should be analyzed efficiently"
    }
];

// Test runner class
class SimilarityTestRunner {
    constructor() {
        this.results = [];
        this.totalTests = 0;
        this.passedTests = 0;
        this.failedTests = 0;
    }

    async runAllTests() {
        console.log('🚀 Starting Similarity Analysis Test Suite...\n');
        
        for (const testCase of testCases) {
            await this.runSingleTest(testCase);
        }
        
        this.printSummary();
    }

    async runSingleTest(testCase) {
        console.log(`📝 Testing: ${testCase.name}`);
        console.log(`   Description: ${testCase.description}`);
        
        const startTime = performance.now();
        
        try {
            // Create a mock submission for testing
            const submissionData = {
                problemId: "test-problem-id",
                language: testCase.language,
                code: testCase.userCode
            };

            // Test the similarity analysis directly
            const similarityResult = await this.testSimilarityAnalysis(
                testCase.userCode,
                testCase.referenceCode,
                testCase.language
            );

            const endTime = performance.now();
            const executionTime = endTime - startTime;

            // Validate results
            const isValid = this.validateResults(similarityResult, testCase, executionTime);
            
            this.totalTests++;
            if (isValid) {
                this.passedTests++;
                console.log(`   ✅ PASSED (${executionTime.toFixed(2)}ms)`);
            } else {
                this.failedTests++;
                console.log(`   ❌ FAILED (${executionTime.toFixed(2)}ms)`);
            }

            this.results.push({
                testCase: testCase.name,
                passed: isValid,
                executionTime,
                similarityScore: similarityResult.similarityScore,
                expectedRange: testCase.expectedSimilarity
            });

        } catch (error) {
            this.totalTests++;
            this.failedTests++;
            console.log(`   ❌ ERROR: ${error.message}`);
            
            this.results.push({
                testCase: testCase.name,
                passed: false,
                error: error.message
            });
        }
        
        console.log(''); // Empty line for readability
    }

    async testSimilarityAnalysis(userCode, referenceCode, language) {
        // Mock the similarity analyzer for testing
        // In a real test, this would use the actual SimilarityAnalyzer class
        const SimilarityAnalyzer = require('./backend/services/similarityAnalyzer');
        const analyzer = new SimilarityAnalyzer();
        
        // Create mock reference solution
        const mockReferenceSolution = {
            solutionCode: referenceCode,
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(n)',
            algorithmType: 'hash_table',
            description: 'Hash table approach for optimal time complexity'
        };

        // Mock the database call
        const originalFindByProblemAndLanguage = analyzer.constructor.prototype.findByProblemAndLanguage;
        SimilarityAnalyzer.prototype.findByProblemAndLanguage = async () => mockReferenceSolution;

        try {
            const result = await analyzer.analyzeSimilarity(userCode, language, 'test-problem-id');
            return result;
        } finally {
            // Restore original method
            if (originalFindByProblemAndLanguage) {
                SimilarityAnalyzer.prototype.findByProblemAndLanguage = originalFindByProblemAndLanguage;
            }
        }
    }

    validateResults(result, testCase, executionTime) {
        const issues = [];

        // Check if analysis completed within time limit
        if (executionTime > TEST_TIMEOUT) {
            issues.push(`Execution time (${executionTime.toFixed(2)}ms) exceeded limit (${TEST_TIMEOUT}ms)`);
        }

        // Check if similarity score is within expected range
        if (result.similarityScore < testCase.expectedSimilarity.min || 
            result.similarityScore > testCase.expectedSimilarity.max) {
            issues.push(`Similarity score (${result.similarityScore}%) outside expected range (${testCase.expectedSimilarity.min}-${testCase.expectedSimilarity.max}%)`);
        }

        // Check if required fields are present
        if (!result.similarityBreakdown) {
            issues.push('Missing similarity breakdown');
        }

        if (!result.codeAnalysis) {
            issues.push('Missing code analysis');
        }

        // Log detailed results
        if (issues.length === 0) {
            console.log(`   📊 Similarity: ${result.similarityScore}% (expected: ${testCase.expectedSimilarity.min}-${testCase.expectedSimilarity.max}%)`);
            if (result.similarityBreakdown) {
                console.log(`   🔍 Breakdown: Token=${result.similarityBreakdown.tokenSimilarity}%, Structural=${result.similarityBreakdown.structuralSimilarity}%, Algorithmic=${result.similarityBreakdown.algorithmicSimilarity}%`);
            }
        } else {
            console.log(`   ⚠️  Issues: ${issues.join(', ')}`);
        }

        return issues.length === 0;
    }

    printSummary() {
        console.log('📋 Test Summary');
        console.log('================');
        console.log(`Total Tests: ${this.totalTests}`);
        console.log(`Passed: ${this.passedTests} ✅`);
        console.log(`Failed: ${this.failedTests} ❌`);
        console.log(`Success Rate: ${((this.passedTests / this.totalTests) * 100).toFixed(1)}%`);
        
        if (this.failedTests > 0) {
            console.log('\n❌ Failed Tests:');
            this.results.filter(r => !r.passed).forEach(result => {
                console.log(`   - ${result.testCase}: ${result.error || 'Validation failed'}`);
            });
        }

        console.log('\n⏱️  Performance Analysis:');
        const executionTimes = this.results.filter(r => r.executionTime).map(r => r.executionTime);
        if (executionTimes.length > 0) {
            const avgTime = executionTimes.reduce((a, b) => a + b, 0) / executionTimes.length;
            const maxTime = Math.max(...executionTimes);
            console.log(`   Average: ${avgTime.toFixed(2)}ms`);
            console.log(`   Maximum: ${maxTime.toFixed(2)}ms`);
            console.log(`   All under 2s limit: ${maxTime < TEST_TIMEOUT ? '✅' : '❌'}`);
        }
    }
}

// Run tests if this file is executed directly
if (require.main === module) {
    const testRunner = new SimilarityTestRunner();
    testRunner.runAllTests().catch(console.error);
}

module.exports = SimilarityTestRunner;
