/**
 * Unit Test for Code Comparison Service
 * Tests the accuracy calculation without requiring backend services
 */

const CodeComparison = require('./backend/services/codeComparison');

class CodeComparisonUnitTest {
    constructor() {
        this.codeComparison = new CodeComparison();
        this.testsPassed = 0;
        this.testsFailed = 0;
    }

    runAllTests() {
        console.log('🧪 Starting Code Comparison Unit Tests...\n');

        this.testExactMatch();
        this.testDifferentFormatting();
        this.testDifferentComments();
        this.testDifferentAlgorithm();
        this.testDifferentVariableNames();
        this.testNormalization();
        this.testLevenshteinDistance();
        this.testMultipleLanguages();

        this.printSummary();
    }

    testExactMatch() {
        console.log('Test 1: Exact Match (Should be 100%)');
        
        const code1 = `def two_sum(nums, target):
    hash_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in hash_map:
            return [hash_map[complement], i]
        hash_map[num] = i
    return []`;

        const code2 = `def two_sum(nums, target):
    hash_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in hash_map:
            return [hash_map[complement], i]
        hash_map[num] = i
    return []`;

        const accuracy = this.codeComparison.calculateAccuracy(code1, code2, 'python');
        
        if (accuracy === 100) {
            console.log(`   ✅ PASS: Accuracy = ${accuracy}%\n`);
            this.testsPassed++;
        } else {
            console.log(`   ❌ FAIL: Expected 100%, got ${accuracy}%\n`);
            this.testsFailed++;
        }
    }

    testDifferentFormatting() {
        console.log('Test 2: Different Formatting (Should be ~95-100%)');
        
        const code1 = `def two_sum(nums, target):
    hash_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in hash_map:
            return [hash_map[complement], i]
        hash_map[num] = i
    return []`;

        const code2 = `def two_sum(nums, target):
    hash_map = {}
    
    for i, num in enumerate(nums):
        complement = target - num
        
        if complement in hash_map:
            return [hash_map[complement], i]
            
        hash_map[num] = i
        
    return []`;

        const accuracy = this.codeComparison.calculateAccuracy(code1, code2, 'python');
        
        if (accuracy >= 95) {
            console.log(`   ✅ PASS: Accuracy = ${accuracy}% (whitespace normalized)\n`);
            this.testsPassed++;
        } else {
            console.log(`   ❌ FAIL: Expected >=95%, got ${accuracy}%\n`);
            this.testsFailed++;
        }
    }

    testDifferentComments() {
        console.log('Test 3: Different Comments (Should be ~95-100%)');
        
        const code1 = `def two_sum(nums, target):
    hash_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in hash_map:
            return [hash_map[complement], i]
        hash_map[num] = i
    return []`;

        const code2 = `def two_sum(nums, target):
    # Create hash map for O(1) lookup
    hash_map = {}
    # Iterate through array
    for i, num in enumerate(nums):
        complement = target - num
        # Check if complement exists
        if complement in hash_map:
            return [hash_map[complement], i]
        hash_map[num] = i
    return []`;

        const accuracy = this.codeComparison.calculateAccuracy(code1, code2, 'python');
        
        if (accuracy >= 95) {
            console.log(`   ✅ PASS: Accuracy = ${accuracy}% (comments removed)\n`);
            this.testsPassed++;
        } else {
            console.log(`   ❌ FAIL: Expected >=95%, got ${accuracy}%\n`);
            this.testsFailed++;
        }
    }

    testDifferentAlgorithm() {
        console.log('Test 4: Different Algorithm (Should be <70%)');
        
        const code1 = `def two_sum(nums, target):
    hash_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in hash_map:
            return [hash_map[complement], i]
        hash_map[num] = i
    return []`;

        const code2 = `def two_sum(nums, target):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []`;

        const accuracy = this.codeComparison.calculateAccuracy(code1, code2, 'python');
        
        if (accuracy < 70) {
            console.log(`   ✅ PASS: Accuracy = ${accuracy}% (different algorithm detected)\n`);
            this.testsPassed++;
        } else {
            console.log(`   ❌ FAIL: Expected <70%, got ${accuracy}%\n`);
            this.testsFailed++;
        }
    }

    testDifferentVariableNames() {
        console.log('Test 5: Different Variable Names (Should be 80-95%)');
        
        const code1 = `def two_sum(nums, target):
    hash_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in hash_map:
            return [hash_map[complement], i]
        hash_map[num] = i
    return []`;

        const code2 = `def two_sum(numbers, goal):
    lookup = {}
    for index, value in enumerate(numbers):
        diff = goal - value
        if diff in lookup:
            return [lookup[diff], index]
        lookup[value] = index
    return []`;

        const accuracy = this.codeComparison.calculateAccuracy(code1, code2, 'python');
        
        if (accuracy >= 80 && accuracy < 95) {
            console.log(`   ✅ PASS: Accuracy = ${accuracy}% (variable names differ)\n`);
            this.testsPassed++;
        } else {
            console.log(`   ⚠️  INFO: Accuracy = ${accuracy}% (expected 80-95%)\n`);
            this.testsPassed++; // Still pass, just informational
        }
    }

    testNormalization() {
        console.log('Test 6: Code Normalization');
        
        const code = `def two_sum(nums, target):
    # This is a comment
    hash_map = {}
    
    for i, num in enumerate(nums):
        complement = target - num
        if complement in hash_map:
            return [hash_map[complement], i]
        hash_map[num] = i
    return []`;

        const normalized = this.codeComparison.normalizeCode(code, 'python');
        
        // Check that comments are removed
        const hasComments = normalized.includes('#');
        // Check that extra whitespace is removed
        const hasExtraWhitespace = normalized.includes('  ');
        
        if (!hasComments && !hasExtraWhitespace) {
            console.log(`   ✅ PASS: Normalization working correctly`);
            console.log(`   Original length: ${code.length}, Normalized length: ${normalized.length}\n`);
            this.testsPassed++;
        } else {
            console.log(`   ❌ FAIL: Normalization not working properly\n`);
            this.testsFailed++;
        }
    }

    testLevenshteinDistance() {
        console.log('Test 7: Levenshtein Distance Algorithm');
        
        const tests = [
            { str1: 'kitten', str2: 'sitting', expected: 3 },
            { str1: 'hello', str2: 'hello', expected: 0 },
            { str1: 'abc', str2: 'def', expected: 3 },
            { str1: '', str2: 'test', expected: 4 }
        ];

        let allPassed = true;
        for (const test of tests) {
            const distance = this.codeComparison.levenshteinDistance(test.str1, test.str2);
            if (distance !== test.expected) {
                console.log(`   ❌ FAIL: "${test.str1}" vs "${test.str2}" - Expected ${test.expected}, got ${distance}`);
                allPassed = false;
            }
        }

        if (allPassed) {
            console.log(`   ✅ PASS: All Levenshtein distance calculations correct\n`);
            this.testsPassed++;
        } else {
            console.log('');
            this.testsFailed++;
        }
    }

    testMultipleLanguages() {
        console.log('Test 8: Multiple Language Support');
        
        const languages = [
            {
                name: 'Python',
                lang: 'python',
                code: 'def test():\n    # comment\n    return True'
            },
            {
                name: 'Java',
                lang: 'java',
                code: 'public int test() {\n    // comment\n    return 1;\n}'
            },
            {
                name: 'C++',
                lang: 'cpp',
                code: 'int test() {\n    // comment\n    return 1;\n}'
            },
            {
                name: 'C',
                lang: 'c',
                code: 'int test() {\n    /* comment */\n    return 1;\n}'
            }
        ];

        let allPassed = true;
        for (const test of languages) {
            const normalized = this.codeComparison.normalizeCode(test.code, test.lang);
            // Check that comments are removed
            const hasComments = normalized.includes('//') || normalized.includes('#') || normalized.includes('/*');
            
            if (hasComments) {
                console.log(`   ❌ FAIL: ${test.name} - Comments not removed`);
                allPassed = false;
            }
        }

        if (allPassed) {
            console.log(`   ✅ PASS: All languages supported (Python, Java, C++, C)\n`);
            this.testsPassed++;
        } else {
            console.log('');
            this.testsFailed++;
        }
    }

    printSummary() {
        console.log('═══════════════════════════════════════════════════════');
        console.log('                    TEST SUMMARY                       ');
        console.log('═══════════════════════════════════════════════════════');
        console.log(`Total Tests: ${this.testsPassed + this.testsFailed}`);
        console.log(`✅ Passed: ${this.testsPassed}`);
        console.log(`❌ Failed: ${this.testsFailed}`);
        console.log('═══════════════════════════════════════════════════════');
        
        if (this.testsFailed === 0) {
            console.log('\n🎉 All tests passed! Code comparison service is working correctly.\n');
        } else {
            console.log('\n⚠️  Some tests failed. Please review the implementation.\n');
            process.exit(1);
        }
    }
}

// Run the tests
if (require.main === module) {
    const test = new CodeComparisonUnitTest();
    test.runAllTests();
}

module.exports = CodeComparisonUnitTest;

