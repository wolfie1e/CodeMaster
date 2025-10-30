#!/usr/bin/env node

/**
 * CodeMaster Automated E2E Testing Script
 * Tests the complete submission flow programmatically
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const API_URL = 'http://localhost:5001';
const RESULTS_FILE = 'test_results.json';

// Test cases
const TEST_CASES = [
  {
    name: 'Two Sum - Correct Solution',
    type: 'array-based',
    problemTitle: 'Two Sum',
    code: `def two_sum(nums, target):
    num_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in num_map:
            return [num_map[complement], i]
        num_map[num] = i
    return []`,
    expectedStatus: 'Accepted',
    expectedAccuracy: 100,
  },
  {
    name: 'Add Binary - Correct Solution',
    type: 'string-based',
    problemTitle: 'Add Binary',
    code: `def add_binary(a, b):
    return bin(int(a, 2) + int(b, 2))[2:]`,
    expectedStatus: 'Accepted',
    expectedAccuracy: 100,
  },
  {
    name: 'Min Stack - Correct Solution',
    type: 'class-based',
    problemTitle: 'Min Stack',
    code: `class MinStack:
    def __init__(self):
        self.stack = []
        self.min_stack = []
    
    def push(self, val):
        self.stack.append(val)
        if not self.min_stack or val <= self.min_stack[-1]:
            self.min_stack.append(val)
    
    def pop(self):
        if self.stack[-1] == self.min_stack[-1]:
            self.min_stack.pop()
        self.stack.pop()
    
    def top(self):
        return self.stack[-1]
    
    def get_min(self):
        return self.min_stack[-1]`,
    expectedStatus: 'Accepted',
    expectedAccuracy: 100,
  },
  {
    name: 'Two Sum - Wrong Logic',
    type: 'wrong-answer',
    problemTitle: 'Two Sum',
    code: `def two_sum(nums, target):
    return [0, 1]`,
    expectedStatus: 'Wrong Answer',
    expectedAccuracy: 'less than 100',
  },
  {
    name: 'Runtime Error - Invalid Syntax',
    type: 'runtime-error',
    problemTitle: 'Two Sum',
    code: `def solution(arr, val):
    this is not valid python syntax
    return arr`,
    expectedStatus: 'Runtime Error',
    expectedAccuracy: 0,
  },
];

// Helper function to make HTTP requests
function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, API_URL);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => {
        try {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: body ? JSON.parse(body) : null,
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: body,
          });
        }
      });
    });

    req.on('error', reject);

    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

// Get problems from API
async function getProblems() {
  console.log('📚 Fetching problems from API...');
  try {
    const response = await makeRequest('GET', '/api/problems');
    if (response.status === 200 && Array.isArray(response.body)) {
      console.log(`✅ Found ${response.body.length} problems`);
      return response.body;
    } else {
      console.error('❌ Failed to fetch problems');
      return [];
    }
  } catch (error) {
    console.error('❌ Error fetching problems:', error.message);
    return [];
  }
}

// Find problem by title
function findProblemByTitle(problems, title) {
  return problems.find((p) => p.title === title);
}

// Submit code
async function submitCode(problemId, code) {
  console.log(`📤 Submitting code for problem ${problemId}...`);
  try {
    const response = await makeRequest('POST', '/api/submit', {
      problemId,
      code,
      language: 'python',
    });

    if (response.status === 201 || response.status === 200) {
      console.log(`✅ Submission accepted: ${response.body._id}`);
      return response.body;
    } else {
      console.error('❌ Submission failed:', response.status);
      return null;
    }
  } catch (error) {
    console.error('❌ Error submitting code:', error.message);
    return null;
  }
}

// Wait for submission result
async function waitForResult(submissionId, maxWait = 30000) {
  console.log(`⏳ Waiting for result (max ${maxWait / 1000}s)...`);
  const startTime = Date.now();

  while (Date.now() - startTime < maxWait) {
    try {
      const response = await makeRequest('GET', `/api/submissions/${submissionId}`);

      if (response.status === 200) {
        const submission = response.body;
        if (submission.status && submission.status !== 'Processing') {
          console.log(`✅ Result received: ${submission.status}`);
          return submission;
        }
      }
    } catch (error) {
      console.error('❌ Error fetching result:', error.message);
    }

    // Wait 1 second before retrying
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  console.error('❌ Timeout waiting for result');
  return null;
}

// Run a single test
async function runTest(testCase, problems) {
  console.log('\n' + '='.repeat(70));
  console.log(`🧪 TEST: ${testCase.name}`);
  console.log('='.repeat(70));

  const problem = findProblemByTitle(problems, testCase.problemTitle);
  if (!problem) {
    console.error(`❌ Problem not found: ${testCase.problemTitle}`);
    return {
      ...testCase,
      result: 'FAILED',
      error: 'Problem not found',
    };
  }

  console.log(`📌 Problem: ${problem.title} (${problem.difficulty})`);

  // Submit code
  const submission = await submitCode(problem._id, testCase.code);
  if (!submission) {
    return {
      ...testCase,
      result: 'FAILED',
      error: 'Submission failed',
    };
  }

  // Wait for result
  const result = await waitForResult(submission._id);
  if (!result) {
    return {
      ...testCase,
      result: 'FAILED',
      error: 'Timeout waiting for result',
    };
  }

  // Verify result
  console.log(`\n📊 Results:`);
  console.log(`   Status: ${result.status}`);
  console.log(`   Accuracy: ${result.accuracy || 0}%`);
  console.log(`   Score: ${result.score || 0}`);

  const statusMatch = result.status === testCase.expectedStatus;
  const accuracyMatch =
    testCase.expectedAccuracy === 'less than 100'
      ? (result.accuracy || 0) < 100
      : (result.accuracy || 0) === testCase.expectedAccuracy;

  const passed = statusMatch && accuracyMatch;

  console.log(`\n✅ Status Match: ${statusMatch ? 'YES' : 'NO'}`);
  console.log(`✅ Accuracy Match: ${accuracyMatch ? 'YES' : 'NO'}`);
  console.log(`\n${passed ? '✅ TEST PASSED' : '❌ TEST FAILED'}`);

  return {
    ...testCase,
    result: passed ? 'PASSED' : 'FAILED',
    submission: {
      id: submission._id,
      status: result.status,
      accuracy: result.accuracy || 0,
      score: result.score || 0,
      testResults: result.testResults || [],
      output: result.output || '',
    },
  };
}

// Main test runner
async function runAllTests() {
  console.log('\n╔════════════════════════════════════════════════════════════════╗');
  console.log('║     CodeMaster Automated E2E Testing - Comprehensive Suite     ║');
  console.log('╚════════════════════════════════════════════════════════════════╝\n');

  console.log(`⏰ Test Start Time: ${new Date().toISOString()}`);
  console.log(`📍 API URL: ${API_URL}`);
  console.log(`📝 Test Cases: ${TEST_CASES.length}\n`);

  // Fetch problems
  const problems = await getProblems();
  if (problems.length === 0) {
    console.error('❌ No problems found. Aborting tests.');
    process.exit(1);
  }

  // Run all tests
  const results = [];
  for (const testCase of TEST_CASES) {
    const result = await runTest(testCase, problems);
    results.push(result);

    // Wait between tests
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }

  // Summary
  console.log('\n' + '='.repeat(70));
  console.log('📋 TEST SUMMARY');
  console.log('='.repeat(70));

  const passed = results.filter((r) => r.result === 'PASSED').length;
  const failed = results.filter((r) => r.result === 'FAILED').length;

  console.log(`\n✅ Passed: ${passed}/${results.length}`);
  console.log(`❌ Failed: ${failed}/${results.length}`);
  console.log(`📊 Success Rate: ${((passed / results.length) * 100).toFixed(1)}%\n`);

  // Detailed results
  console.log('Detailed Results:');
  results.forEach((r, i) => {
    const status = r.result === 'PASSED' ? '✅' : '❌';
    console.log(`${status} ${i + 1}. ${r.name}`);
    if (r.submission) {
      console.log(`   Status: ${r.submission.status}, Accuracy: ${r.submission.accuracy}%`);
    }
    if (r.error) {
      console.log(`   Error: ${r.error}`);
    }
  });

  // Save results
  fs.writeFileSync(RESULTS_FILE, JSON.stringify(results, null, 2));
  console.log(`\n💾 Results saved to: ${RESULTS_FILE}`);

  console.log(`\n⏰ Test End Time: ${new Date().toISOString()}`);
  console.log('\n' + '='.repeat(70));
  console.log(passed === results.length ? '🎉 ALL TESTS PASSED!' : '⚠️  SOME TESTS FAILED');
  console.log('='.repeat(70) + '\n');

  process.exit(passed === results.length ? 0 : 1);
}

// Run tests
runAllTests().catch((error) => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});

