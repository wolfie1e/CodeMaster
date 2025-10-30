const axios = require('axios');
const io = require('socket.io-client');

const API_URL = 'http://localhost:5000/api';
const SOCKET_URL = 'http://localhost:5000';

class SubmissionTester {
    constructor() {
        this.socket = null;
        this.authToken = null;
    }

    async testSubmissionPipeline() {
        try {
            console.log('🧪 Testing Submission Pipeline...\n');

            // Step 1: Setup Socket.IO connection
            await this.setupSocketConnection();

            // Step 2: Login to get auth token
            await this.login();

            // Step 3: Get a problem to submit to
            const problem = await this.getProblem();

            // Step 4: Submit code
            const submission = await this.submitCode(problem._id);

            // Step 5: Monitor submission progress
            await this.monitorSubmission(submission.submissionId);

            console.log('\n✅ Submission pipeline test completed successfully!');

        } catch (error) {
            console.error('❌ Test failed:', error.message);
        } finally {
            if (this.socket) {
                this.socket.disconnect();
            }
        }
    }

    async setupSocketConnection() {
        return new Promise((resolve) => {
            console.log('🔌 Setting up Socket.IO connection...');
            this.socket = io(SOCKET_URL);
            
            this.socket.on('connect', () => {
                console.log('✅ Socket.IO connected');
                resolve();
            });

            this.socket.on('submission-update', (data) => {
                console.log('📡 Received submission update:', {
                    submissionId: data.submissionId,
                    status: data.status,
                    message: data.message,
                    progress: data.progress
                });
            });

            this.socket.on('disconnect', () => {
                console.log('🔌 Socket.IO disconnected');
            });
        });
    }

    async login() {
        console.log('🔐 Logging in...');
        try {
            const response = await axios.post(`${API_URL}/auth/login`, {
                email: 'test@example.com',
                password: 'password123'
            });
            this.authToken = response.data.token;
            console.log('✅ Login successful');
        } catch (error) {
            // If login fails, try to register first
            console.log('📝 Registering new user...');
            await axios.post(`${API_URL}/auth/register`, {
                name: 'Test User',
                username: 'testuser',
                email: 'test@example.com',
                password: 'password123'
            });
            
            const loginResponse = await axios.post(`${API_URL}/auth/login`, {
                email: 'test@example.com',
                password: 'password123'
            });
            this.authToken = loginResponse.data.token;
            console.log('✅ Registration and login successful');
        }
    }

    async getProblem() {
        console.log('📋 Getting a problem...');
        const response = await axios.get(`${API_URL}/problems`);
        const problems = response.data;
        
        if (problems.length === 0) {
            throw new Error('No problems found in database');
        }
        
        const problem = problems[0];
        console.log(`✅ Selected problem: "${problem.title}"`);
        return problem;
    }

    async submitCode(problemId) {
        console.log('📤 Submitting code...');
        
        // Simple Python solution for Two Sum
        const code = `def twoSum(nums, target):
    num_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in num_map:
            return [num_map[complement], i]
        num_map[num] = i
    return []`;

        const response = await axios.post(`${API_URL}/submissions`, {
            problemId: problemId,
            language: 'python',
            code: code
        }, {
            headers: {
                'Authorization': `Bearer ${this.authToken}`
            }
        });

        console.log('✅ Code submitted successfully');
        console.log('📋 Submission ID:', response.data.submissionId);
        
        // Join the submission room for real-time updates
        this.socket.emit('join-submission', response.data.submissionId);
        
        return response.data;
    }

    async monitorSubmission(submissionId) {
        console.log('👀 Monitoring submission progress...');
        
        return new Promise((resolve) => {
            let timeout = setTimeout(() => {
                console.log('⏰ Monitoring timeout reached');
                resolve();
            }, 30000); // 30 second timeout

            this.socket.on('submission-update', (data) => {
                if (data.submissionId === submissionId) {
                    console.log(`📊 Status: ${data.status} - ${data.message || 'Processing...'}`);
                    
                    // Check if submission is complete
                    if (['Accepted', 'Wrong Answer', 'Runtime Error', 'Compilation Error', 'Time Limit Exceeded'].includes(data.status)) {
                        console.log('🎯 Submission completed!');
                        if (data.result) {
                            console.log('📈 Results:', {
                                status: data.result.status,
                                executionTime: data.result.executionTime,
                                testResults: data.result.testResults?.length || 0
                            });
                        }
                        clearTimeout(timeout);
                        resolve();
                    }
                }
            });
        });
    }
}

// Run the test
const tester = new SubmissionTester();
tester.testSubmissionPipeline();
