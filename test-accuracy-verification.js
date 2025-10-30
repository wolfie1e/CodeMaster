/**
 * Test Script for Code Accuracy Verification System
 * 
 * This script tests:
 * 1. Exact match (100% accuracy) - should show "Code has passed"
 * 2. Partial match (<100% accuracy) - should show "Code not passed" with percentage
 */

const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

class AccuracyVerificationTest {
    constructor() {
        this.authToken = null;
        this.problemId = null;
    }

    async runTests() {
        console.log('🚀 Starting Code Accuracy Verification Tests...\n');

        try {
            // Step 1: Setup and authenticate
            await this.authenticate();

            // Step 2: Get or create a test problem
            await this.setupTestProblem();

            // Step 3: Create reference solution
            await this.createReferenceSolution();

            // Step 4: Test exact match (100% accuracy)
            await this.testExactMatch();

            // Step 5: Test partial match (<100% accuracy)
            await this.testPartialMatch();

            console.log('\n✅ All accuracy verification tests completed successfully!');

        } catch (error) {
            console.error('❌ Test failed:', error.message);
            if (error.response) {
                console.error('Response data:', error.response.data);
            }
            process.exit(1);
        }
    }

    async authenticate() {
        console.log('🔐 Authenticating...');
        
        try {
            const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
                email: 'test@codemaster.com',
                password: 'testpassword123'
            });
            this.authToken = loginResponse.data.token;
            console.log('   ✅ Authenticated successfully\n');
        } catch (error) {
            // Try to register if login fails
            try {
                await axios.post(`${API_BASE_URL}/auth/register`, {
                    username: 'testuser',
                    email: 'test@codemaster.com',
                    password: 'testpassword123'
                });
                
                const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
                    email: 'test@codemaster.com',
                    password: 'testpassword123'
                });
                this.authToken = loginResponse.data.token;
                console.log('   ✅ User created and authenticated\n');
            } catch (registerError) {
                throw new Error('Authentication failed');
            }
        }
    }

    async setupTestProblem() {
        console.log('📚 Setting up test problem...');
        
        // Get existing problems
        const problemsResponse = await axios.get(`${API_BASE_URL}/problems`);
        const problems = problemsResponse.data;

        if (problems.length > 0) {
            this.problemId = problems[0]._id;
            console.log(`   ✅ Using existing problem: ${problems[0].title}\n`);
        } else {
            // Create a test problem
            const newProblem = await axios.post(`${API_BASE_URL}/problems`, {
                title: "Two Sum",
                description: "Find two numbers that add up to target",
                difficulty: "Easy",
                testCases: [
                    { input: "[2,7,11,15], 9", output: "[0,1]" },
                    { input: "[3,2,4], 6", output: "[1,2]" }
                ]
            }, {
                headers: { Authorization: `Bearer ${this.authToken}` }
            });
            this.problemId = newProblem.data._id;
            console.log('   ✅ Created new test problem\n');
        }
    }

    async createReferenceSolution() {
        console.log('📝 Creating reference solution...');
        
        const referenceSolutionCode = `def two_sum(nums, target):
    hash_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in hash_map:
            return [hash_map[complement], i]
        hash_map[num] = i
    return []`;

        try {
            await axios.post(`${API_BASE_URL}/reference-solutions`, {
                problemId: this.problemId,
                language: 'python',
                solutionCode: referenceSolutionCode,
                timeComplexity: 'O(n)',
                spaceComplexity: 'O(n)',
                algorithmType: 'hashing',
                description: 'Optimal solution using hash map',
                keyInsights: ['Hash map for O(1) lookup', 'Single pass solution']
            }, {
                headers: { Authorization: `Bearer ${this.authToken}` }
            });
            console.log('   ✅ Reference solution created\n');
        } catch (error) {
            if (error.response?.status === 400) {
                console.log('   ℹ️  Reference solution already exists\n');
            } else {
                throw error;
            }
        }
    }

    async testExactMatch() {
        console.log('🧪 Test 1: Exact Match (100% Accuracy)');
        console.log('   Testing with code identical to reference solution...');
        
        const exactMatchCode = `def two_sum(nums, target):
    hash_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in hash_map:
            return [hash_map[complement], i]
        hash_map[num] = i
    return []`;

        const response = await axios.post(`${API_BASE_URL}/submissions`, {
            problemId: this.problemId,
            language: 'python',
            code: exactMatchCode
        }, {
            headers: { Authorization: `Bearer ${this.authToken}` }
        });

        const submissionId = response.data.submissionId;
        console.log(`   📝 Submission ID: ${submissionId}`);

        // Wait for processing
        const result = await this.waitForSubmission(submissionId);
        
        console.log(`   📊 Status: ${result.status}`);
        console.log(`   🎯 Accuracy: ${result.accuracyPercentage}%`);
        
        if (result.accuracyPercentage === 100) {
            console.log('   ✅ PASS: Accuracy is 100% - "Code has passed" should be displayed');
        } else {
            console.log(`   ❌ FAIL: Expected 100% accuracy, got ${result.accuracyPercentage}%`);
        }
        console.log('');
    }

    async testPartialMatch() {
        console.log('🧪 Test 2: Partial Match (<100% Accuracy)');
        console.log('   Testing with slightly different code...');
        
        const partialMatchCode = `def two_sum(nums, target):
    # Different approach - brute force
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []`;

        const response = await axios.post(`${API_BASE_URL}/submissions`, {
            problemId: this.problemId,
            language: 'python',
            code: partialMatchCode
        }, {
            headers: { Authorization: `Bearer ${this.authToken}` }
        });

        const submissionId = response.data.submissionId;
        console.log(`   📝 Submission ID: ${submissionId}`);

        // Wait for processing
        const result = await this.waitForSubmission(submissionId);
        
        console.log(`   📊 Status: ${result.status}`);
        console.log(`   🎯 Accuracy: ${result.accuracyPercentage}%`);
        
        if (result.accuracyPercentage < 100) {
            console.log(`   ✅ PASS: Accuracy is ${result.accuracyPercentage}% - "Code not passed" should be displayed`);
        } else {
            console.log('   ❌ FAIL: Expected accuracy < 100%');
        }
        console.log('');
    }

    async waitForSubmission(submissionId, maxWaitTime = 30000) {
        const startTime = Date.now();
        
        while (Date.now() - startTime < maxWaitTime) {
            try {
                const response = await axios.get(`${API_BASE_URL}/submissions/${submissionId}`, {
                    headers: { Authorization: `Bearer ${this.authToken}` }
                });

                const submission = response.data;
                
                if (submission.status && submission.status !== 'Pending' && submission.status !== 'Processing') {
                    return submission;
                }
                
                await new Promise(resolve => setTimeout(resolve, 1000));
                
            } catch (error) {
                console.log('      ⏳ Waiting for submission to complete...');
                await new Promise(resolve => setTimeout(resolve, 2000));
            }
        }
        
        throw new Error('Submission processing timeout');
    }
}

// Run the tests
if (require.main === module) {
    const test = new AccuracyVerificationTest();
    test.runTests().catch(console.error);
}

module.exports = AccuracyVerificationTest;

