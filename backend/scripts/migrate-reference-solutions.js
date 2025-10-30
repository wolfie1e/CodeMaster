const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const Problem = require('../models/Problem');
const ReferenceSolution = require('../models/ReferenceSolution');

async function migrateReferenceSolutions() {
    try {
        console.log('🔄 Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('✅ Connected to MongoDB');

        // Get all problems with reference solutions
        const problems = await Problem.find({ 
            referenceSolutions: { $exists: true, $ne: [] } 
        });

        console.log(`\n📚 Found ${problems.length} problems with reference solutions`);

        let created = 0;
        let skipped = 0;
        let errors = 0;

        for (const problem of problems) {
            console.log(`\n📝 Processing: ${problem.title}`);
            
            for (const refSol of problem.referenceSolutions) {
                try {
                    // Check if reference solution already exists
                    const existing = await ReferenceSolution.findOne({
                        problemId: problem._id,
                        language: refSol.language
                    });

                    if (existing) {
                        console.log(`  ⏭️  Skipped ${refSol.language} (already exists)`);
                        skipped++;
                        continue;
                    }

                    // Create new ReferenceSolution document
                    const referenceSolution = new ReferenceSolution({
                        problemId: problem._id,
                        language: refSol.language,
                        solutionCode: refSol.code,
                        timeComplexity: refSol.timeComplexity || 'O(n)',
                        spaceComplexity: refSol.spaceComplexity || 'O(1)',
                        algorithmType: refSol.algorithmType || 'other',
                        description: `Reference solution for ${problem.title}`,
                        difficulty: problem.difficulty,
                        isOptimal: true,
                        createdBy: 'system'
                    });

                    await referenceSolution.save();
                    console.log(`  ✅ Created ${refSol.language} reference solution`);
                    created++;
                } catch (error) {
                    console.error(`  ❌ Error creating ${refSol.language} reference solution:`, error.message);
                    errors++;
                }
            }
        }

        console.log('\n' + '='.repeat(50));
        console.log('📊 Migration Summary:');
        console.log(`  ✅ Created: ${created}`);
        console.log(`  ⏭️  Skipped: ${skipped}`);
        console.log(`  ❌ Errors: ${errors}`);
        console.log('='.repeat(50));

        // Verify the migration
        const totalRefSolutions = await ReferenceSolution.countDocuments();
        console.log(`\n✅ Total reference solutions in database: ${totalRefSolutions}`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
}

migrateReferenceSolutions();

