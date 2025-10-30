#!/usr/bin/env node

/**
 * CodeMaster Submission Pipeline Test Suite
 * Tests the complete end-to-end submission flow
 */

const axios = require('axios');
const io = require('socket.io-client');

const API_BASE = 'http://localhost:5000/api';
const SOCKET_URL = 'http://localhost:5000';

// Test code samples for each language
const TEST_CODES = {
    python: {
        correct: 'print("Hello World")',
        incorrect: 'print("Hello World"',  // Missing closing parenthesis
        runtime_error: 'print(undefined_variable)'
    },
    java: {
        correct: `public class Solution {
    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}`,
        incorrect: `public class Solution {
    public static void main(String[] args) {
        System.out.println("Hello World")  // Missing semicolon
    }
}`,
        runtime_error: `public class Solution {
    public static void main(String[] args) {
        int[] arr = new int[1];
        System.out.println(arr[10]);  // Array index out of bounds
    }
}`
    },
    cpp: {
        correct: `#include <iostream>
int main() {
    std::cout << "Hello World";
    return 0;
}`,
        incorrect: `#include <iostream>
int main() {
    std::cout << "Hello World"  // Missing semicolon
    return 0;
}`,
        runtime_error: `#include <iostream>
int main() {
    int* ptr = nullptr;
    std::cout << *ptr;  // Null pointer dereference
    return 0;
}`
    },
    c: {
        correct: `#include <stdio.h>
int main() {
    printf("Hello World");
    return 0;
}`,
        incorrect: `#include <stdio.h>
int main() {
    printf("Hello World")  // Missing semicolon
    return 0;
}`,
        runtime_error: `#include <stdio.h>
int main() {
    int* ptr = NULL;
    printf("%d", *ptr);  // Null pointer dereference
    return 0;
}`
    }
};

class SubmissionTester {
    constructor() {
        this.authToken = null;
        this.socket = null;
        this.testResults = [];
    }

    async authenticate() {
        try {
            console.log('🔐 Authenticating test user...');
            
            // Try to register a test user
            try {
                await axios.post(`${API_BASE}/auth/register`, {
                    username: 'testuser_pipeline',
                    email: 'test_pipeline@example.com',
                    password: 'testpass123'
                });
                console.log('✅ Test user registered');
            } catch (error) {
                if (error.response?.status !== 400) {
                    throw error;
                }
                console.log('ℹ️  Test user already exists');
            }

            // Login
            const loginResponse = await axios.post(`${API_BASE}/auth/login`, {
                email: 'test_pipeline@example.com',
                password: 'testpass123'
            });

            this.authToken = loginResponse.data.token;
            console.log('✅ Authentication successful');
            return true;
        } catch (error) {
            console.error('❌ Authentication failed:', error.message);
            return false;
        }
    }

    async getTestProblem() {
        try {
            console.log('📋 Fetching test problem...');
            const response = await axios.get(`${API_BASE}/problems`);
            const problems = response.data;
            
            if (problems.length === 0) {
                throw new Error('No problems available for testing');
            }

            const testProblem = problems[0];
            console.log(`✅ Using problem: ${testProblem.title}`);
            return testProblem;
        } catch (error) {
            console.error('❌ Failed to fetch problems:', error.message);
            return null;
        }
    }

    setupSocketConnection() {
        return new Promise((resolve) => {
            console.log('🔌 Setting up Socket.IO connection...');
            this.socket = io(SOCKET_URL);
            
            this.socket.on('connect', () => {
                console.log('✅ Socket.IO connected');
                resolve();
            });

            this.socket.on('submission-update', (data) => {
                console.log('📡 Received submission update:', data);
            });

            this.socket.on('disconnect', () => {
                console.log('🔌 Socket.IO disconnected');
            });
        });
    }

    async testSubmission(problemId, language, code, expectedResult) {
        try {
            console.log(`\n🧪 Testing ${language} submission (${expectedResult})...`);
            
            const submissionData = {
                problemId,
                language,
                code
            };

            const response = await axios.post(`${API_BASE}/submissions`, submissionData, {
                headers: {
                    'Authorization': `Bearer ${this.authToken}`
                }
            });

            const submissionId = response.data.submissionId;
            console.log(`📝 Submission created: ${submissionId}`);

            // Join submission room for real-time updates
            if (this.socket) {
                this.socket.emit('join-submission', submissionId);
            }

            // Wait for processing (simulate real-time monitoring)
            await this.waitForSubmissionResult(submissionId);

            return { success: true, submissionId };
        } catch (error) {
            console.error(`❌ Submission failed:`, error.response?.data || error.message);
            return { success: false, error: error.message };
        }
    }

    async waitForSubmissionResult(submissionId, timeout = 30000) {
        return new Promise((resolve) => {
            const startTime = Date.now();
            
            const checkResult = async () => {
                try {
                    const response = await axios.get(`${API_BASE}/submissions/${submissionId}`, {
                        headers: {
                            'Authorization': `Bearer ${this.authToken}`
                        }
                    });

                    const submission = response.data;
                    
                    if (submission.status !== 'pending' && submission.status !== 'processing') {
                        console.log(`✅ Submission completed with status: ${submission.status}`);
                        console.log(`📊 Result: ${submission.result}`);
                        resolve(submission);
                        return;
                    }

                    if (Date.now() - startTime > timeout) {
                        console.log('⏰ Submission timeout');
                        resolve({ status: 'timeout' });
                        return;
                    }

                    setTimeout(checkResult, 1000);
                } catch (error) {
                    console.error('❌ Error checking submission:', error.message);
                    resolve({ status: 'error', error: error.message });
                }
            };

            checkResult();
        });
    }

    async runAllTests() {
        console.log('🚀 Starting CodeMaster Submission Pipeline Tests\n');

        // Step 1: Authentication
        if (!await this.authenticate()) {
            return;
        }

        // Step 2: Get test problem
        const problem = await this.getTestProblem();
        if (!problem) {
            return;
        }

        // Step 3: Setup Socket.IO
        await this.setupSocketConnection();

        // Step 4: Test submissions for each language
        for (const [language, codes] of Object.entries(TEST_CODES)) {
            console.log(`\n📝 Testing ${language.toUpperCase()} submissions:`);
            
            // Test correct code
            await this.testSubmission(problem._id, language, codes.correct, 'success');
            
            // Test compilation error
            await this.testSubmission(problem._id, language, codes.incorrect, 'compilation_error');
            
            // Test runtime error
            await this.testSubmission(problem._id, language, codes.runtime_error, 'runtime_error');
        }

        // Cleanup
        if (this.socket) {
            this.socket.disconnect();
        }

        console.log('\n🎉 All tests completed!');
    }
}

// Run tests if this file is executed directly
if (require.main === module) {
    const tester = new SubmissionTester();
    tester.runAllTests().catch(console.error);
}

module.exports = SubmissionTester;
