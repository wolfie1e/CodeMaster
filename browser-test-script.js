/**
 * Browser-based CodeMaster Testing Script
 * Run this in the browser developer console on the CodeMaster frontend
 * to test the submission pipeline functionality
 */

class BrowserSubmissionTester {
    constructor() {
        this.API_BASE = 'http://localhost:5000/api';
        this.testResults = [];
    }

    log(message, type = 'info') {
        const timestamp = new Date().toLocaleTimeString();
        const prefix = type === 'error' ? '❌' : type === 'success' ? '✅' : 'ℹ️';
        console.log(`[${timestamp}] ${prefix} ${message}`);
    }

    async testAPIConnection() {
        try {
            this.log('Testing API connection...');
            const response = await fetch(`${this.API_BASE}/problems`);
            if (response.ok) {
                const problems = await response.json();
                this.log(`API connection successful. Found ${problems.length} problems.`, 'success');
                return true;
            } else {
                this.log(`API connection failed with status: ${response.status}`, 'error');
                return false;
            }
        } catch (error) {
            this.log(`API connection error: ${error.message}`, 'error');
            return false;
        }
    }

    async testSocketIOConnection() {
        return new Promise((resolve) => {
            this.log('Testing Socket.IO connection...');
            
            if (typeof io === 'undefined') {
                this.log('Socket.IO client not available', 'error');
                resolve(false);
                return;
            }

            const socket = io('http://localhost:5000');
            
            const timeout = setTimeout(() => {
                this.log('Socket.IO connection timeout', 'error');
                socket.disconnect();
                resolve(false);
            }, 5000);

            socket.on('connect', () => {
                clearTimeout(timeout);
                this.log('Socket.IO connection successful', 'success');
                socket.disconnect();
                resolve(true);
            });

            socket.on('connect_error', (error) => {
                clearTimeout(timeout);
                this.log(`Socket.IO connection error: ${error.message}`, 'error');
                resolve(false);
            });
        });
    }

    checkLocalStorage() {
        this.log('Checking localStorage for authentication...');
        const token = localStorage.getItem('token');
        if (token) {
            this.log('Authentication token found in localStorage', 'success');
            return true;
        } else {
            this.log('No authentication token found. Please login first.', 'error');
            return false;
        }
    }

    checkCurrentPage() {
        this.log('Checking current page...');
        const path = window.location.pathname;
        const url = window.location.href;
        
        this.log(`Current URL: ${url}`);
        this.log(`Current path: ${path}`);
        
        if (path.includes('/problem/')) {
            this.log('On problem page - good for testing submissions', 'success');
            return 'problem';
        } else if (path === '/') {
            this.log('On home page');
            return 'home';
        } else if (path === '/login') {
            this.log('On login page');
            return 'login';
        } else {
            this.log(`On ${path} page`);
            return 'other';
        }
    }

    checkCodeEditor() {
        this.log('Checking for code editor...');
        
        // Look for common code editor elements
        const textareas = document.querySelectorAll('textarea');
        const codeElements = document.querySelectorAll('[class*="code"], [class*="editor"]');
        
        if (textareas.length > 0) {
            this.log(`Found ${textareas.length} textarea element(s)`, 'success');
            return textareas[0];
        } else if (codeElements.length > 0) {
            this.log(`Found ${codeElements.length} code editor element(s)`, 'success');
            return codeElements[0];
        } else {
            this.log('No code editor found on this page', 'error');
            return null;
        }
    }

    checkSubmitButton() {
        this.log('Checking for submit button...');
        
        const submitButtons = document.querySelectorAll('button[type="submit"], button:contains("Submit"), [class*="submit"]');
        const buttons = Array.from(document.querySelectorAll('button')).filter(btn => 
            btn.textContent.toLowerCase().includes('submit') || 
            btn.textContent.toLowerCase().includes('run')
        );
        
        if (buttons.length > 0) {
            this.log(`Found ${buttons.length} potential submit button(s)`, 'success');
            return buttons[0];
        } else {
            this.log('No submit button found', 'error');
            return null;
        }
    }

    async simulateSubmission() {
        this.log('Attempting to simulate a code submission...');
        
        const editor = this.checkCodeEditor();
        const submitBtn = this.checkSubmitButton();
        
        if (!editor || !submitBtn) {
            this.log('Cannot simulate submission - missing editor or submit button', 'error');
            return false;
        }

        // Try to set test code
        const testCode = 'print("Hello World")';
        if (editor.tagName === 'TEXTAREA') {
            editor.value = testCode;
            editor.dispatchEvent(new Event('input', { bubbles: true }));
            this.log('Test code inserted into textarea', 'success');
        } else {
            this.log('Cannot insert code - editor type not supported', 'error');
            return false;
        }

        // Note: We don't actually click submit to avoid unwanted submissions
        this.log('Submission simulation prepared (not executed to avoid unwanted submissions)');
        this.log('To complete the test, manually click the submit button');
        
        return true;
    }

    checkNetworkRequests() {
        this.log('Monitoring network requests...');
        
        // Override fetch to monitor API calls
        const originalFetch = window.fetch;
        let requestCount = 0;
        
        window.fetch = function(...args) {
            requestCount++;
            const url = args[0];
            console.log(`🌐 Network Request #${requestCount}: ${url}`);
            
            return originalFetch.apply(this, args)
                .then(response => {
                    console.log(`📡 Response #${requestCount}: ${response.status} ${response.statusText}`);
                    return response;
                })
                .catch(error => {
                    console.log(`❌ Request #${requestCount} failed: ${error.message}`);
                    throw error;
                });
        };
        
        this.log('Network monitoring enabled. Check console for request details.', 'success');
        
        // Restore original fetch after 30 seconds
        setTimeout(() => {
            window.fetch = originalFetch;
            this.log('Network monitoring disabled');
        }, 30000);
    }

    async runAllTests() {
        this.log('🚀 Starting CodeMaster Browser Tests');
        this.log('=====================================');
        
        // Test 1: API Connection
        await this.testAPIConnection();
        
        // Test 2: Socket.IO Connection
        await this.testSocketIOConnection();
        
        // Test 3: Authentication
        this.checkLocalStorage();
        
        // Test 4: Current Page
        const pageType = this.checkCurrentPage();
        
        // Test 5: UI Elements (if on problem page)
        if (pageType === 'problem') {
            this.checkCodeEditor();
            this.checkSubmitButton();
            await this.simulateSubmission();
        }
        
        // Test 6: Network Monitoring
        this.checkNetworkRequests();
        
        this.log('=====================================');
        this.log('🎉 Browser tests completed!');
        this.log('Monitor the console for network requests and submission updates.');
    }
}

// Auto-run tests when script is loaded
console.log('CodeMaster Browser Testing Script Loaded');
console.log('Run: new BrowserSubmissionTester().runAllTests()');

// Create global instance for easy access
window.codemaster_tester = new BrowserSubmissionTester();
