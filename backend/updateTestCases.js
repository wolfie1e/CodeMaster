const mongoose = require('mongoose');
const Problem = require('./models/Problem');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/codemaster';

async function updateAllProblemsWithTestCases() {
    try {
        await mongoose.connect(MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        
        console.log('Connected to MongoDB');
        
        // Get all problems
        const problems = await Problem.find({});
        console.log(`Found ${problems.length} problems to update`);
        
        for (const problem of problems) {
            // Generate 7 test cases based on existing ones
            const newTestCases = generateSevenTestCases(problem);
            
            // Update the problem
            await Problem.findByIdAndUpdate(problem._id, {
                testCases: newTestCases
            });
            
            console.log(`Updated ${problem.title} with ${newTestCases.length} test cases`);
        }
        
        console.log('All problems updated successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error updating problems:', error);
        process.exit(1);
    }
}

function generateSevenTestCases(problem) {
    const existingTestCases = problem.testCases || [];
    const newTestCases = [];
    
    // Add existing test cases as public (first 4 will be public)
    for (let i = 0; i < Math.min(4, existingTestCases.length); i++) {
        newTestCases.push({
            input: existingTestCases[i].input,
            output: existingTestCases[i].output,
            hidden: false
        });
    }
    
    // Generate additional test cases based on problem type
    const additionalCases = generateAdditionalTestCases(problem, existingTestCases);
    
    // Add additional cases to reach 7 total
    for (let i = 0; i < additionalCases.length && newTestCases.length < 7; i++) {
        newTestCases.push({
            input: additionalCases[i].input,
            output: additionalCases[i].output,
            hidden: newTestCases.length >= 4 // Last 3 are hidden
        });
    }
    
    // If we still don't have 7, duplicate and modify existing ones
    while (newTestCases.length < 7) {
        const baseCase = existingTestCases[newTestCases.length % existingTestCases.length];
        const modifiedCase = modifyTestCase(problem, baseCase, newTestCases.length);
        newTestCases.push({
            input: modifiedCase.input,
            output: modifiedCase.output,
            hidden: newTestCases.length >= 4
        });
    }
    
    return newTestCases;
}

function generateAdditionalTestCases(problem, existingCases) {
    const title = problem.title.toLowerCase();
    const additionalCases = [];
    
    // Generate test cases based on problem patterns
    if (title.includes('two sum')) {
        additionalCases.push(
            { input: "[1,2,3,4,5]\n9", output: "[3,4]" },
            { input: "[0,4,3,0]\n0", output: "[0,3]" },
            { input: "[-1,-2,-3,-4,-5]\n-8", output: "[2,4]" },
            { input: "[1000000,2000000,3000000]\n5000000", output: "[1,2]" }
        );
    } else if (title.includes('palindrome')) {
        additionalCases.push(
            { input: "12321", output: "true" },
            { input: "0", output: "true" },
            { input: "1234567890", output: "false" },
            { input: "-12321", output: "false" }
        );
    } else if (title.includes('reverse')) {
        additionalCases.push(
            { input: "1534236469", output: "0" },
            { input: "-2147483648", output: "0" },
            { input: "1000000003", output: "3000000001" },
            { input: "7463847412", output: "2147483647" }
        );
    } else if (title.includes('roman')) {
        additionalCases.push(
            { input: "58", output: "LVIII" },
            { input: "1994", output: "MCMXCIV" },
            { input: "27", output: "XXVII" },
            { input: "3999", output: "MMMCMXCIX" }
        );
    } else if (title.includes('parentheses') || title.includes('bracket')) {
        additionalCases.push(
            { input: "()[]{}", output: "true" },
            { input: "([)]", output: "false" },
            { input: "{[()]}", output: "true" },
            { input: "((((((((", output: "false" }
        );
    } else if (title.includes('merge') && title.includes('sorted')) {
        additionalCases.push(
            { input: "[1,2,3,0,0,0]\n3\n[2,5,6]\n3", output: "[1,2,2,3,5,6]" },
            { input: "[1]\n1\n[]\n0", output: "[1]" },
            { input: "[0]\n0\n[1]\n1", output: "[1]" },
            { input: "[4,5,6,0,0,0]\n3\n[1,2,3]\n3", output: "[1,2,3,4,5,6]" }
        );
    } else {
        // Generic additional test cases
        if (existingCases.length > 0) {
            const baseCase = existingCases[0];
            additionalCases.push(
                { input: baseCase.input, output: baseCase.output },
                { input: modifyInput(baseCase.input, 1), output: modifyOutput(baseCase.output, 1) },
                { input: modifyInput(baseCase.input, 2), output: modifyOutput(baseCase.output, 2) },
                { input: modifyInput(baseCase.input, 3), output: modifyOutput(baseCase.output, 3) }
            );
        }
    }
    
    return additionalCases;
}

function modifyTestCase(problem, baseCase, index) {
    return {
        input: modifyInput(baseCase.input, index),
        output: modifyOutput(baseCase.output, index)
    };
}

function modifyInput(input, modifier) {
    // Simple input modification - in a real system, this would be more sophisticated
    if (input.includes('[') && input.includes(']')) {
        // Array input - modify numbers
        return input.replace(/\d+/g, (match) => {
            const num = parseInt(match);
            return (num + modifier).toString();
        });
    } else if (/^\d+$/.test(input)) {
        // Single number
        return (parseInt(input) + modifier).toString();
    } else if (input.includes('"')) {
        // String input
        return input.replace(/"/g, '').slice(0, -modifier) + '"';
    }
    return input;
}

function modifyOutput(output, modifier) {
    // Simple output modification - in a real system, this would be more sophisticated
    if (output.includes('[') && output.includes(']')) {
        // Array output
        return output.replace(/\d+/g, (match) => {
            const num = parseInt(match);
            return (num + modifier).toString();
        });
    } else if (/^\d+$/.test(output)) {
        // Single number
        return (parseInt(output) + modifier).toString();
    } else if (output === 'true') {
        return modifier % 2 === 0 ? 'true' : 'false';
    } else if (output === 'false') {
        return modifier % 2 === 0 ? 'false' : 'true';
    }
    return output;
}

updateAllProblemsWithTestCases();
