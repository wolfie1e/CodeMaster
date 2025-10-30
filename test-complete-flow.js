#!/usr/bin/env node

/**
 * Test Complete Submission Flow
 * Tests the entire flow: Frontend → Backend → Judge Worker → Backend → Frontend
 */

const axios = require('axios');
const io = require('socket.io-client');

const API_URL = 'http://localhost:5001/api';
const SOCKET_URL = 'http://localhost:5001';

async function testCompleteFlow() {
    console.log('\n🧪 Testing Complete Submission Flow\n');
    console.log('═══════════════════════════════════════════════════════\n');

    try {
        // Step 1: Get Two Sum problem (simple function-based)
        console.log('📋 Step 1: Fetching Two Sum problem...');
        const problemsResponse = await axios.get(`${API_URL}/problems`);
        const twoSumProblem = problemsResponse.data.find(p => p.title === 'Two Sum');
        
        if (!twoSumProblem) {
            console.error('❌ Two Sum problem not found');
            process.exit(1);
        }
        
        console.log(`✅ Found problem: ${twoSumProblem.title} (${twoSumProblem._id})\n`);

        // Step 2: Setup Socket.IO connection
        console.log('🔌 Step 2: Setting up Socket.IO connection...');
        const socket = io(SOCKET_URL, {
            path: '/socket.io',
            transports: ['websocket', 'polling']
        });

        await new Promise((resolve) => {
            socket.on('connect', () => {
                console.log(`✅ Socket.IO connected: ${socket.id}\n`);
                resolve();
            });
        });

        // Step 3: Submit correct Two Sum solution
        console.log('📤 Step 3: Submitting correct Two Sum solution...');
        const correctCode = `def twoSum(nums, target):
    num_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in num_map:
            return [num_map[complement], i]
        num_map[num] = i
    return []`;

        const submissionResponse = await axios.post(`${API_URL}/submissions`, {
            problemId: twoSumProblem._id,
            language: 'python',
            code: correctCode
        });

        const submissionId = submissionResponse.data.submissionId;
        console.log(`✅ Submission created: ${submissionId}\n`);

        // Step 4: Join submission room
        console.log('🚪 Step 4: Joining submission room...');
        socket.emit('join-submission', submissionId);
        console.log(`✅ Joined room: submission-${submissionId}\n`);

        // Step 5: Listen for updates
        console.log('👂 Step 5: Listening for submission updates...\n');
        console.log('═══════════════════════════════════════════════════════\n');

        let updateCount = 0;
        const startTime = Date.now();
        let receivedFinalResult = false;

        socket.on('submission-update', (data) => {
            updateCount++;
            const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
            
            console.log(`📡 Update #${updateCount} (${elapsed}s):`);
            console.log(`   Submission ID: ${data.submissionId}`);
            console.log(`   Status: ${data.status}`);
            
            if (data.message) {
                console.log(`   Message: ${data.message}`);
            }
            
            if (data.progress) {
                console.log(`   Progress: ${data.progress.current}/${data.progress.total}`);
            }
            
            if (data.testCaseResult) {
                console.log(`   Test Case: ${data.testCaseResult.passed ? '✅ PASSED' : '❌ FAILED'}`);
                if (data.testCaseResult.input) {
                    console.log(`   Input: ${data.testCaseResult.input}`);
                }
                if (data.testCaseResult.expectedOutput) {
                    console.log(`   Expected: ${data.testCaseResult.expectedOutput}`);
                }
                if (data.testCaseResult.actualOutput) {
                    console.log(`   Actual: ${data.testCaseResult.actualOutput}`);
                }
            }
            
            if (data.result) {
                receivedFinalResult = true;
                console.log(`\n   📊 Final Result:`);
                console.log(`      Status: ${data.result.status}`);
                console.log(`      Execution Time: ${data.result.executionTime}ms`);
                console.log(`      Test Results: ${data.result.testResults?.length || 0} tests`);
                
                if (data.result.accuracyPercentage !== undefined) {
                    console.log(`      Accuracy: ${data.result.accuracyPercentage}%`);
                    if (data.result.accuracyPercentage === 100) {
                        console.log(`      ✅ Code has passed!`);
                    } else {
                        console.log(`      ⚠️  Code not passed (${data.result.accuracyPercentage}% accuracy)`);
                    }
                }
                
                if (data.result.similarityScore !== undefined) {
                    console.log(`      Similarity: ${data.result.similarityScore}%`);
                }
                
                if (data.result.testResults) {
                    console.log(`\n      Test Case Details:`);
                    data.result.testResults.forEach((test, idx) => {
                        console.log(`         ${idx + 1}. ${test.passed ? '✅' : '❌'} ${test.passed ? 'PASSED' : 'FAILED'}`);
                    });
                }
                
                console.log('\n═══════════════════════════════════════════════════════');
                console.log('🎉 Submission completed successfully!');
                console.log(`   Total updates received: ${updateCount}`);
                console.log(`   Total time: ${elapsed}s`);
                console.log('═══════════════════════════════════════════════════════\n');
                
                socket.disconnect();
                process.exit(0);
            }
            console.log('');
        });

        // Timeout after 60 seconds
        setTimeout(() => {
            console.log('\n⏰ Timeout: No final result received after 60 seconds');
            console.log(`   Updates received: ${updateCount}`);
            console.log(`   Received final result: ${receivedFinalResult ? 'Yes' : 'No'}`);
            
            if (updateCount === 0) {
                console.log('\n❌ ISSUE: No updates received at all!');
                console.log('   Possible causes:');
                console.log('   1. Frontend not joining submission room');
                console.log('   2. Judge worker not emitting events');
                console.log('   3. Backend not forwarding events');
                console.log('   4. Socket.IO connection issues');
            } else if (!receivedFinalResult) {
                console.log('\n❌ ISSUE: Received updates but no final result!');
                console.log('   Possible causes:');
                console.log('   1. Judge worker crashed during processing');
                console.log('   2. Test execution failed');
                console.log('   3. Result not being sent properly');
            }
            
            console.log('\n❌ Test failed: Submission did not complete\n');
            socket.disconnect();
            process.exit(1);
        }, 60000);

    } catch (error) {
        console.error('\n❌ Error during test:', error.message);
        if (error.response) {
            console.error('   Status:', error.response.status);
            console.error('   Response:', error.response.data);
        }
        process.exit(1);
    }
}

// Run the test
testCompleteFlow();

