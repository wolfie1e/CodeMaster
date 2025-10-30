const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testUnauthenticatedSubmission() {
    try {
        console.log('🧪 Testing unauthenticated submission...\n');

        // Step 1: Get a problem to submit to
        console.log('📋 Getting problem...');
        const problemsResponse = await axios.get(`${API_URL}/problems`);
        const twoSumProblem = problemsResponse.data.find(p => p.title === 'Two Sum');
        
        if (!twoSumProblem) {
            throw new Error('Two Sum problem not found');
        }
        
        console.log('✅ Found Two Sum problem');

        // Step 2: Try to submit code without authentication
        console.log('📤 Attempting to submit code without authentication...');
        
        const code = `def twoSum(nums, target):
    num_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in num_map:
            return [num_map[complement], i]
        num_map[num] = i
    return []`;

        try {
            const response = await axios.post(`${API_URL}/submissions`, {
                problemId: twoSumProblem._id,
                language: 'python',
                code: code
            });
            
            console.log('❌ Unexpected success - submission should have been rejected');
            console.log('Response:', response.data);
        } catch (error) {
            if (error.response?.status === 401) {
                console.log('✅ Correctly rejected unauthenticated submission');
                console.log('📋 Status:', error.response.status);
                console.log('📋 Message:', error.response.data.msg || error.response.data.message);
            } else {
                console.log('❌ Unexpected error:', error.response?.status, error.response?.data);
            }
        }

        console.log('\n✅ Unauthenticated submission test completed!');

    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
}

testUnauthenticatedSubmission();
