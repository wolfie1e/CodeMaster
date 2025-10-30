const axios = require('axios');
const io = require('socket.io-client');

const API_URL = 'http://localhost:5000/api';
const SOCKET_URL = 'http://localhost:5000';

async function testCorrectSubmission() {
    const socket = io(SOCKET_URL);
    
    try {
        console.log('🧪 Testing correct submission...\n');

        // Wait for socket connection
        await new Promise(resolve => {
            socket.on('connect', resolve);
        });

        // Login
        const loginResponse = await axios.post(`${API_URL}/auth/login`, {
            email: 'test@example.com',
            password: 'password123'
        });
        const authToken = loginResponse.data.token;

        // Get Two Sum problem
        const problemsResponse = await axios.get(`${API_URL}/problems`);
        const twoSumProblem = problemsResponse.data.find(p => p.title === 'Two Sum');
        
        if (!twoSumProblem) {
            console.log('❌ Two Sum problem not found');
            return;
        }

        console.log('✅ Found Two Sum problem');

        // Submit correct Two Sum solution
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
        }, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });

        const submissionId = submissionResponse.data.submissionId;
        console.log('📤 Submitted correct Two Sum solution');
        console.log('📋 Submission ID:', submissionId);

        // Join submission room
        socket.emit('join-submission', submissionId);

        // Monitor progress
        await new Promise((resolve) => {
            const timeout = setTimeout(() => {
                console.log('⏰ Test timeout');
                resolve();
            }, 30000);

            socket.on('submission-update', (data) => {
                if (data.submissionId === submissionId) {
                    console.log(`📊 Status: ${data.status} - ${data.message || 'Processing...'}`);
                    
                    if (['Accepted', 'Wrong Answer', 'Runtime Error', 'Compilation Error'].includes(data.status)) {
                        console.log('🎯 Final result:', data.status);
                        if (data.result) {
                            console.log('📈 Execution time:', data.result.executionTime + 'ms');
                            console.log('📈 Test results:', data.result.testResults?.length || 0, 'tests');
                        }
                        clearTimeout(timeout);
                        resolve();
                    }
                }
            });
        });

        console.log('\n✅ Correct submission test completed!');

    } catch (error) {
        console.error('❌ Test failed:', error.message);
    } finally {
        socket.disconnect();
    }
}

testCorrectSubmission();
