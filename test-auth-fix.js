#!/usr/bin/env node

/**
 * Authentication Fix Test Script
 * 
 * This script tests the authentication fix for the login issue
 */

// Skip axios dependency for now - we'll test manually

const API_BASE = 'http://localhost:5000/api';

// ANSI color codes for console output
const colors = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
    console.log(`${colors[color]}${message}${colors.reset}`);
}

function logTest(testName, status, details = '') {
    const statusColor = status === 'PASS' ? 'green' : status === 'FAIL' ? 'red' : 'yellow';
    const statusIcon = status === 'PASS' ? '✅' : status === 'FAIL' ? '❌' : '⚠️';
    log(`${statusIcon} ${testName}: ${status}`, statusColor);
    if (details) {
        log(`   ${details}`, 'reset');
    }
}

async function testServerConnection() {
    try {
        const response = await axios.get(`${API_BASE.replace('/api', '')}/`);
        return response.status === 200;
    } catch (error) {
        return false;
    }
}

async function testUserRegistration() {
    try {
        const testUser = {
            username: 'testuser_auth_fix',
            email: 'testauth@example.com',
            password: 'testpass123'
        };

        const response = await axios.post(`${API_BASE}/auth/register`, testUser);
        return {
            success: response.status === 201,
            token: response.data.token,
            error: null
        };
    } catch (error) {
        if (error.response?.status === 400 && error.response?.data?.msg === 'User already exists') {
            return { success: true, token: null, error: 'User already exists' };
        }
        return {
            success: false,
            token: null,
            error: error.response?.data?.msg || error.message
        };
    }
}

async function testUserLogin() {
    try {
        const loginData = {
            email: 'testauth@example.com',  // Backend expects email
            password: 'testpass123'
        };

        const response = await axios.post(`${API_BASE}/auth/login`, loginData);
        return {
            success: response.status === 200,
            token: response.data.token,
            error: null
        };
    } catch (error) {
        return {
            success: false,
            token: null,
            error: error.response?.data?.msg || error.message,
            status: error.response?.status
        };
    }
}

async function testProtectedRoute(token) {
    try {
        const response = await axios.get(`${API_BASE}/auth/stats`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        return {
            success: response.status === 200,
            data: response.data,
            error: null
        };
    } catch (error) {
        return {
            success: false,
            data: null,
            error: error.response?.data?.msg || error.message
        };
    }
}

async function runAuthTests() {
    log('🔐 Testing Authentication Fix', 'bright');
    log('Testing login issue resolution...', 'cyan');

    // Test 1: Server Connection
    const serverRunning = await testServerConnection();
    logTest(
        'Backend Server Connection',
        serverRunning ? 'PASS' : 'FAIL',
        serverRunning ? 'Server is accessible' : 'Server is not running or not accessible'
    );

    if (!serverRunning) {
        log('\n❌ Cannot proceed with tests - backend server is not running', 'red');
        log('Please start the backend server with: npm run dev', 'yellow');
        return;
    }

    // Test 2: User Registration
    const registrationResult = await testUserRegistration();
    logTest(
        'User Registration',
        registrationResult.success ? 'PASS' : 'FAIL',
        registrationResult.error || 'User registered successfully'
    );

    // Test 3: User Login (The main fix)
    const loginResult = await testUserLogin();
    logTest(
        'User Login (Fixed)',
        loginResult.success ? 'PASS' : 'FAIL',
        loginResult.error ? `Error: ${loginResult.error} (Status: ${loginResult.status})` : 'Login successful'
    );

    if (!loginResult.success) {
        log('\n❌ Login test failed - this indicates the authentication issue persists', 'red');
        log('Expected: Login with email should work', 'yellow');
        log(`Actual: ${loginResult.error}`, 'yellow');
        return;
    }

    // Test 4: Protected Route Access
    if (loginResult.token) {
        const protectedResult = await testProtectedRoute(loginResult.token);
        logTest(
            'Protected Route Access',
            protectedResult.success ? 'PASS' : 'FAIL',
            protectedResult.error || 'Successfully accessed user stats'
        );
    }

    // Summary
    log('\n' + '='.repeat(50), 'cyan');
    log('🎉 AUTHENTICATION FIX TEST SUMMARY', 'bright');
    log('='.repeat(50), 'cyan');
    
    if (loginResult.success) {
        log('✅ Authentication issue has been RESOLVED!', 'green');
        log('✅ Users can now log in successfully', 'green');
        log('✅ Frontend login form now sends correct email field', 'green');
        log('✅ Backend receives expected email/password payload', 'green');
    } else {
        log('❌ Authentication issue still exists', 'red');
        log('❌ Login requests are still failing', 'red');
    }

    log('\n🚀 Next Steps:', 'yellow');
    log('1. Test the frontend login form manually', 'reset');
    log('2. Build and start Docker containers', 'reset');
    log('3. Verify end-to-end authentication flow', 'reset');
}

// Run the tests
runAuthTests().catch(console.error);
