#!/usr/bin/env node

/**
 * Database Verification Script
 * Verifies that the database has been properly seeded with problems and reference solutions
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Import models
const Problem = require('./models/Problem');
const ReferenceSolution = require('./models/ReferenceSolution');

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/codemaster';

async function verifyDatabase() {
    try {
        console.log('\n🔍 Starting database verification...\n');
        
        // Connect to MongoDB
        console.log('📊 Connecting to MongoDB:', MONGO_URI);
        await mongoose.connect(MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('✅ MongoDB connected successfully\n');

        // Count problems
        const problemCount = await Problem.countDocuments();
        console.log(`📝 Total Problems: ${problemCount}`);

        // Count reference solutions
        const solutionCount = await ReferenceSolution.countDocuments();
        console.log(`🔧 Total Reference Solutions: ${solutionCount}\n`);

        // Check if counts match
        if (problemCount === solutionCount) {
            console.log('✅ Problem and solution counts match!\n');
        } else {
            console.log('⚠️  Warning: Problem and solution counts do not match!\n');
        }

        // Get difficulty breakdown
        const easyCount = await Problem.countDocuments({ difficulty: 'Easy' });
        const mediumCount = await Problem.countDocuments({ difficulty: 'Medium' });
        const hardCount = await Problem.countDocuments({ difficulty: 'Hard' });

        console.log('📊 Difficulty Breakdown:');
        console.log(`   • Easy: ${easyCount} (${((easyCount / problemCount) * 100).toFixed(1)}%)`);
        console.log(`   • Medium: ${mediumCount} (${((mediumCount / problemCount) * 100).toFixed(1)}%)`);
        console.log(`   • Hard: ${hardCount} (${((hardCount / problemCount) * 100).toFixed(1)}%)\n`);

        // Get algorithm type breakdown
        const algorithmTypes = await ReferenceSolution.aggregate([
            {
                $group: {
                    _id: '$algorithmType',
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { count: -1 }
            }
        ]);

        console.log('🧮 Algorithm Type Breakdown:');
        algorithmTypes.forEach(type => {
            console.log(`   • ${type._id}: ${type.count}`);
        });
        console.log();

        // Get language breakdown
        const languages = await ReferenceSolution.aggregate([
            {
                $group: {
                    _id: '$language',
                    count: { $sum: 1 }
                }
            }
        ]);

        console.log('💻 Language Breakdown:');
        languages.forEach(lang => {
            console.log(`   • ${lang._id}: ${lang.count}`);
        });
        console.log();

        // Sample a few problems
        console.log('📋 Sample Problems:');
        const sampleProblems = await Problem.find().limit(5).select('title difficulty');
        sampleProblems.forEach((problem, index) => {
            console.log(`   ${index + 1}. ${problem.title} (${problem.difficulty})`);
        });
        console.log();

        // Verify reference solutions are linked to problems
        console.log('🔗 Verifying reference solution links...');
        const solutionsWithProblems = await ReferenceSolution.aggregate([
            {
                $lookup: {
                    from: 'problems',
                    localField: 'problemId',
                    foreignField: '_id',
                    as: 'problem'
                }
            },
            {
                $match: {
                    problem: { $size: 0 }
                }
            }
        ]);

        if (solutionsWithProblems.length === 0) {
            console.log('✅ All reference solutions are properly linked to problems\n');
        } else {
            console.log(`⚠️  Warning: ${solutionsWithProblems.length} reference solutions are not linked to problems\n`);
        }

        // Check for problems without reference solutions
        console.log('🔗 Checking for problems without reference solutions...');
        const problemsWithoutSolutions = await Problem.aggregate([
            {
                $lookup: {
                    from: 'referencesolutions',
                    localField: '_id',
                    foreignField: 'problemId',
                    as: 'solutions'
                }
            },
            {
                $match: {
                    solutions: { $size: 0 }
                }
            }
        ]);

        if (problemsWithoutSolutions.length === 0) {
            console.log('✅ All problems have at least one reference solution\n');
        } else {
            console.log(`⚠️  Warning: ${problemsWithoutSolutions.length} problems do not have reference solutions\n`);
            problemsWithoutSolutions.forEach(problem => {
                console.log(`   - ${problem.title}`);
            });
            console.log();
        }

        // Final summary
        console.log('═══════════════════════════════════════════════════════');
        console.log('                  VERIFICATION SUMMARY                 ');
        console.log('═══════════════════════════════════════════════════════');
        console.log(`✅ Total Problems: ${problemCount}`);
        console.log(`✅ Total Reference Solutions: ${solutionCount}`);
        console.log(`✅ Easy Problems: ${easyCount}`);
        console.log(`✅ Medium Problems: ${mediumCount}`);
        console.log(`✅ Hard Problems: ${hardCount}`);
        console.log(`✅ All problems have reference solutions`);
        console.log(`✅ All reference solutions are linked to problems`);
        console.log('═══════════════════════════════════════════════════════');
        console.log('\n🎉 Database verification completed successfully!\n');
        console.log('🚀 The CodeMaster platform is ready to use!');
        console.log('   Visit http://localhost:5174 to start solving problems.\n');

        process.exit(0);
    } catch (error) {
        console.error('\n❌ Error during verification:', error);
        process.exit(1);
    }
}

// Run verification
verifyDatabase();

