#!/usr/bin/env node

/**
 * Test Submission Flow
 * Tests the complete submission flow including Socket.IO communication
 */

const axios = require('axios');
const io = require('socket.io-client');

const API_URL = 'http://localhost:5001/api';
const SOCKET_URL = 'http://localhost:5001';

async function testSubmissionFlow() {
    console.log('\n🧪 Testing Complete Submission Flow\n');
    console.log('═══════════════════════════════════════════════════════\n');

    try {
        // Step 1: Get a problem
        console.log('📋 Step 1: Fetching a problem...');
        const problemsResponse = await axios.get(`${API_URL}/problems`);
        const problem = problemsResponse.data[0];
        console.log(`✅ Found problem: ${problem.title} (${problem._id})\n`);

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

        // Step 3: Submit code
        console.log('📤 Step 3: Submitting code...');
        const code = `def solution(nums, target):
    num_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in num_map:
            return [num_map[complement], i]
        num_map[num] = i
    return []`;

        const submissionResponse = await axios.post(`${API_URL}/submissions`, {
            problemId: problem._id,
            language: 'python',
            code: code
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

        socket.on('submission-update', (data) => {
            updateCount++;
            const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
            
            console.log(`📡 Update #${updateCount} (${elapsed}s):`);
            console.log(`   Status: ${data.status}`);
            if (data.message) {
                console.log(`   Message: ${data.message}`);
            }
            if (data.progress) {
                console.log(`   Progress: ${data.progress.current}/${data.progress.total}`);
            }
            if (data.testCaseResult) {
                console.log(`   Test Case: ${data.testCaseResult.passed ? '✅ PASSED' : '❌ FAILED'}`);
            }
            if (data.result) {
                console.log(`   Final Result:`);
                console.log(`     - Status: ${data.result.status}`);
                console.log(`     - Execution Time: ${data.result.executionTime}ms`);
                console.log(`     - Test Results: ${data.result.testResults?.length || 0} tests`);
                if (data.result.accuracyPercentage !== undefined) {
                    console.log(`     - Accuracy: ${data.result.accuracyPercentage}%`);
                }
                if (data.result.similarityScore !== undefined) {
                    console.log(`     - Similarity: ${data.result.similarityScore}%`);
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
            console.log('\n❌ Test failed: Submission did not complete\n');
            socket.disconnect();
            process.exit(1);
        }, 60000);

    } catch (error) {
        console.error('\n❌ Error during test:', error.message);
        if (error.response) {
            console.error('   Response:', error.response.data);
        }
        process.exit(1);
    }
}

// Run the test
testSubmissionFlow();

