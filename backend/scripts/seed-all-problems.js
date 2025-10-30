#!/usr/bin/env node

/**
 * Comprehensive problem seeding script for Docker
 * This script loads all problems from various data files and seeds MongoDB
 * Run this after containers are started: docker-compose exec backend-api node scripts/seed-all-problems.js
 */

const mongoose = require('mongoose');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://admin:password@mongodb:27017/codemaster?authSource=admin';

// Import all problem data files
const moreProblems = require('../more-problems-data.js');
const finalProblems = require('../final-problems-data.js');
const extraProblems = require('../extra-problems-data.js');
const additionalProblems = require('../additional-problems-data.js');
const finalElevenProblems = require('../final-eleven-problems-data.js');

async function seedDatabase() {
    try {
        console.log('🔄 Connecting to MongoDB...');
        await mongoose.connect(MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 10000
        });
        console.log('✅ Connected to MongoDB');

        // Get the Problem model
        const Problem = require('../models/Problem');

        // Check if problems already exist
        const existingCount = await Problem.countDocuments();
        if (existingCount > 0) {
            console.log(`ℹ️  Database already contains ${existingCount} problems. Skipping seeding.`);
            console.log('💡 To re-seed, first clear the database manually.');
            await mongoose.connection.close();
            process.exit(0);
        }

        // Combine all problems from data files
        let allProblemsData = [];

        // Add problems from data files
        if (Array.isArray(moreProblems)) {
            console.log(`📦 Loading ${moreProblems.length} problems from more-problems-data.js`);
            allProblemsData = allProblemsData.concat(moreProblems);
        }
        if (Array.isArray(finalProblems)) {
            console.log(`📦 Loading ${finalProblems.length} problems from final-problems-data.js`);
            allProblemsData = allProblemsData.concat(finalProblems);
        }
        if (Array.isArray(extraProblems)) {
            console.log(`📦 Loading ${extraProblems.length} problems from extra-problems-data.js`);
            allProblemsData = allProblemsData.concat(extraProblems);
        }
        if (Array.isArray(additionalProblems)) {
            console.log(`📦 Loading ${additionalProblems.length} problems from additional-problems-data.js`);
            allProblemsData = allProblemsData.concat(additionalProblems);
        }
        if (Array.isArray(finalElevenProblems)) {
            console.log(`📦 Loading ${finalElevenProblems.length} problems from final-eleven-problems-data.js`);
            allProblemsData = allProblemsData.concat(finalElevenProblems);
        }

        // Remove duplicates by title
        const uniqueProblems = [];
        const seenTitles = new Set();
        for (const problem of allProblemsData) {
            if (!seenTitles.has(problem.title)) {
                uniqueProblems.push(problem);
                seenTitles.add(problem.title);
            }
        }

        console.log(`\n📚 Seeding ${uniqueProblems.length} unique problems...`);

        // Insert problems in batches to avoid memory issues
        const batchSize = 10;
        let insertedCount = 0;

        for (let i = 0; i < uniqueProblems.length; i += batchSize) {
            const batch = uniqueProblems.slice(i, i + batchSize);
            await Problem.insertMany(batch);
            insertedCount += batch.length;
            console.log(`  ✓ Inserted ${insertedCount}/${uniqueProblems.length} problems`);
        }

        // Verify final count
        const finalCount = await Problem.countDocuments();
        console.log(`\n✅ Successfully seeded ${finalCount} problems!`);
        console.log(`📊 Database now contains ${finalCount} problems`);

        // Show sample of problems
        console.log('\n📋 Sample problems:');
        const sampleProblems = await Problem.find().limit(5);
        sampleProblems.forEach((p, i) => {
            console.log(`  ${i + 1}. ${p.title} (${p.difficulty})`);
        });

        // Show difficulty breakdown
        const easyCount = await Problem.countDocuments({ difficulty: 'Easy' });
        const mediumCount = await Problem.countDocuments({ difficulty: 'Medium' });
        const hardCount = await Problem.countDocuments({ difficulty: 'Hard' });
        console.log('\n📊 Difficulty breakdown:');
        console.log(`  Easy: ${easyCount}`);
        console.log(`  Medium: ${mediumCount}`);
        console.log(`  Hard: ${hardCount}`);

        await mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error.message);
        console.error(error.stack);
        process.exit(1);
    }
}

seedDatabase();

