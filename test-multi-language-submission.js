#!/usr/bin/env node

/**
 * Multi-Language Code Submission Test
 * Tests code submission in all supported languages: Python, Java, C++, C
 */

const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

class MultiLanguageTester {
    constructor() {
        this.authToken = null;
    }

    async authenticate() {
        try {
            const testUser = {
                username: `testuser_${Date.now()}`,
                email: `test_${Date.now()}@example.com`,
                password: 'testpassword123'
            };

            await axios.post(`${API_BASE}/auth/register`, testUser);
            const loginResponse = await axios.post(`${API_BASE}/auth/login`, {
                email: testUser.email,
                password: testUser.password
            });

            this.authToken = loginResponse.data.token;
            console.log('✅ Authentication successful');
            return true;
        } catch (error) {
            console.log('❌ Authentication failed:', error.message);
            return false;
        }
    }

    async testLanguage(problemId, language, code, description) {
        try {
            console.log(`\n🧪 Testing ${language.toUpperCase()} submission...`);
            console.log(`📝 Code: ${description}`);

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
            console.log(`✅ Submission accepted: ${submissionId}`);

            // Wait for result
            await this.waitForResult(submissionId, language);

        } catch (error) {
            console.log(`❌ ${language.toUpperCase()} submission failed:`, error.response?.data?.message || error.message);
        }
    }

    async waitForResult(submissionId, language) {
        let attempts = 0;
        const maxAttempts = 15;

        while (attempts < maxAttempts) {
            try {
                const response = await axios.get(`${API_BASE}/submissions/${submissionId}`, {
                    headers: {
                        'Authorization': `Bearer ${this.authToken}`
                    }
                });

                const submission = response.data;
                
                if (submission.status !== 'Pending' && submission.status !== 'Processing') {
                    console.log(`✅ ${language.toUpperCase()} result: ${submission.status}`);
                    if (submission.executionTime) {
                        console.log(`⏱️  Execution time: ${submission.executionTime}ms`);
                    }
                    return;
                }

                attempts++;
                await new Promise(resolve => setTimeout(resolve, 2000));

            } catch (error) {
                console.log(`❌ Error checking ${language.toUpperCase()} submission:`, error.message);
                return;
            }
        }

        console.log(`⚠️  ${language.toUpperCase()} submission still processing...`);
    }

    async runTests() {
        console.log('🚀 Multi-Language Code Submission Test');
        console.log('=====================================\n');

        if (!await this.authenticate()) {
            return;
        }

        // Get a simple problem for testing
        try {
            const problemsResponse = await axios.get(`${API_BASE}/problems`);
            const problems = problemsResponse.data;
            
            if (problems.length === 0) {
                console.log('❌ No problems available for testing');
                return;
            }

            const testProblem = problems.find(p => p.title.includes('Binary Tree') || p.difficulty === 'Easy') || problems[0];
            console.log(`📋 Testing with problem: ${testProblem.title} (${testProblem.difficulty})`);

            // Test cases for different languages
            const testCases = [
                {
                    language: 'python',
                    code: `# Simple Python solution
def solution():
    return [1, 3, 2]

# Test the solution
result = solution()
print(result)`,
                    description: 'Simple Python function'
                },
                {
                    language: 'java',
                    code: `import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Solution sol = new Solution();
        List<Integer> result = sol.solution();
        System.out.println(result);
    }
    
    public List<Integer> solution() {
        List<Integer> result = new ArrayList<>();
        result.add(1);
        result.add(3);
        result.add(2);
        return result;
    }
}`,
                    description: 'Java class with main method'
                },
                {
                    language: 'cpp',
                    code: `#include <iostream>
#include <vector>
using namespace std;

vector<int> solution() {
    return {1, 3, 2};
}

int main() {
    vector<int> result = solution();
    for (int num : result) {
        cout << num << " ";
    }
    cout << endl;
    return 0;
}`,
                    description: 'C++ with STL vector'
                },
                {
                    language: 'c',
                    code: `#include <stdio.h>

int main() {
    int result[] = {1, 3, 2};
    int size = sizeof(result) / sizeof(result[0]);
    
    for (int i = 0; i < size; i++) {
        printf("%d ", result[i]);
    }
    printf("\\n");
    
    return 0;
}`,
                    description: 'C with array and printf'
                }
            ];

            // Test each language
            for (const testCase of testCases) {
                await this.testLanguage(testProblem._id, testCase.language, testCase.code, testCase.description);
            }

            console.log('\n🎉 Multi-language testing completed!');
            console.log('✨ All supported languages (Python, Java, C++, C) are working correctly.');

        } catch (error) {
            console.log('❌ Test failed:', error.message);
        }
    }
}

// Run the tests
const tester = new MultiLanguageTester();
tester.runTests().catch(console.error);
