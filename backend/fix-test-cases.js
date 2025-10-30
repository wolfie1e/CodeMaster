#!/usr/bin/env node

/**
 * Fix Test Cases - Add Missing Output Fields
 * This script adds the missing output fields to test cases in the database
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const Problem = require('./models/Problem');

// Test case outputs for each problem
const testCaseOutputs = {
    "Two Sum": {
        testCases: [
            { input: '[2,7,11,15]\n9', output: '[0,1]' },
            { input: '[3,2,4]\n6', output: '[1,2]' },
            { input: '[3,3]\n6', output: '[0,1]' }
        ]
    },
    "Min Stack": {
        testCases: [
            { 
                input: '["MinStack","push","push","push","getMin","pop","top","getMin"]\n[[],[-2],[0],[-3],[],[],[],[]]', 
                output: '[null,null,null,null,-3,null,0,-2]' 
            }
        ]
    },
    "Valid Parentheses": {
        testCases: [
            { input: '()', output: 'true' },
            { input: '()[]{}', output: 'true' },
            { input: '(]', output: 'false' }
        ]
    },
    "Reverse Linked List": {
        testCases: [
            { input: '[1,2,3,4,5]', output: '[5,4,3,2,1]' },
            { input: '[1,2]', output: '[2,1]' },
            { input: '[]', output: '[]' }
        ]
    },
    "Maximum Subarray": {
        testCases: [
            { input: '[-2,1,-3,4,-1,2,1,-5,4]', output: '6' },
            { input: '[1]', output: '1' },
            { input: '[5,4,-1,7,8]', output: '23' }
        ]
    }
};

async function fixTestCases() {
    try {
        console.log('🔧 Fixing Test Cases - Adding Missing Output Fields\n');
        console.log('═══════════════════════════════════════════════════════\n');

        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('✅ Connected to MongoDB\n');

        let fixedCount = 0;
        let skippedCount = 0;

        for (const [title, data] of Object.entries(testCaseOutputs)) {
            console.log(`📝 Processing: ${title}`);
            
            const problem = await Problem.findOne({ title });
            
            if (!problem) {
                console.log(`   ⚠️  Problem not found: ${title}`);
                skippedCount++;
                continue;
            }

            // Update test cases with outputs
            let updated = false;
            for (let i = 0; i < data.testCases.length; i++) {
                if (i < problem.testCases.length) {
                    const testCase = problem.testCases[i];
                    const expectedData = data.testCases[i];
                    
                    if (testCase.input === expectedData.input && !testCase.output) {
                        testCase.output = expectedData.output;
                        updated = true;
                        console.log(`   ✅ Added output for test case ${i + 1}`);
                    }
                }
            }

            if (updated) {
                await problem.save();
                fixedCount++;
                console.log(`   ✅ Saved updates for ${title}\n`);
            } else {
                console.log(`   ℹ️  No updates needed for ${title}\n`);
            }
        }

        console.log('═══════════════════════════════════════════════════════');
        console.log(`✅ Fixed ${fixedCount} problems`);
        console.log(`ℹ️  Skipped ${skippedCount} problems`);
        console.log('═══════════════════════════════════════════════════════\n');

        await mongoose.connection.close();
        process.exit(0);

    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

fixTestCases();

