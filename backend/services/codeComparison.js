/**
 * Code Comparison Service
 * Provides exact code matching functionality for verification
 */

class CodeComparison {
    /**
     * Normalize code by removing comments and extra whitespace
     * @param {string} code - The code to normalize
     * @param {string} language - Programming language
     * @returns {string} Normalized code
     */
    normalizeCode(code, language) {
        let normalized = code;

        // Remove comments based on language
        switch (language) {
            case 'python':
                // Remove single-line comments
                normalized = normalized.replace(/#.*/g, '');
                // Remove multi-line strings used as comments
                normalized = normalized.replace(/"""[\s\S]*?"""/g, '');
                normalized = normalized.replace(/'''[\s\S]*?'''/g, '');
                break;
            
            case 'java':
            case 'cpp':
            case 'c':
                // Remove single-line comments
                normalized = normalized.replace(/\/\/.*/g, '');
                // Remove multi-line comments
                normalized = normalized.replace(/\/\*[\s\S]*?\*\//g, '');
                break;
        }

        // Normalize whitespace
        // 1. Remove leading/trailing whitespace from each line
        normalized = normalized.split('\n')
            .map(line => line.trim())
            .filter(line => line.length > 0) // Remove empty lines
            .join('\n');

        // 2. Normalize multiple spaces to single space
        normalized = normalized.replace(/\s+/g, ' ');

        // 3. Remove spaces around operators and punctuation for consistent comparison
        normalized = normalized.replace(/\s*([{}()\[\];,])\s*/g, '$1');

        return normalized.trim();
    }

    /**
     * Calculate exact match percentage between two code strings
     * @param {string} userCode - User's submitted code
     * @param {string} referenceCode - Reference solution code
     * @param {string} language - Programming language
     * @returns {number} Accuracy percentage (0-100)
     */
    calculateAccuracy(userCode, referenceCode, language) {
        // Normalize both codes
        const normalizedUser = this.normalizeCode(userCode, language);
        const normalizedReference = this.normalizeCode(referenceCode, language);

        // If codes are identical after normalization, return 100%
        if (normalizedUser === normalizedReference) {
            return 100;
        }

        // Calculate similarity using Levenshtein distance
        const distance = this.levenshteinDistance(normalizedUser, normalizedReference);
        const maxLength = Math.max(normalizedUser.length, normalizedReference.length);

        if (maxLength === 0) {
            return 0;
        }

        // Convert distance to similarity percentage
        const similarity = ((maxLength - distance) / maxLength) * 100;
        
        // Round to 2 decimal places
        return Math.round(similarity * 100) / 100;
    }

    /**
     * Calculate Levenshtein distance between two strings
     * @param {string} str1 - First string
     * @param {string} str2 - Second string
     * @returns {number} Edit distance
     */
    levenshteinDistance(str1, str2) {
        const len1 = str1.length;
        const len2 = str2.length;

        // Create a 2D array for dynamic programming
        const dp = Array(len1 + 1).fill(null).map(() => Array(len2 + 1).fill(0));

        // Initialize base cases
        for (let i = 0; i <= len1; i++) {
            dp[i][0] = i;
        }
        for (let j = 0; j <= len2; j++) {
            dp[0][j] = j;
        }

        // Fill the dp table
        for (let i = 1; i <= len1; i++) {
            for (let j = 1; j <= len2; j++) {
                if (str1[i - 1] === str2[j - 1]) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    dp[i][j] = Math.min(
                        dp[i - 1][j] + 1,      // deletion
                        dp[i][j - 1] + 1,      // insertion
                        dp[i - 1][j - 1] + 1   // substitution
                    );
                }
            }
        }

        return dp[len1][len2];
    }

    /**
     * Calculate character-level similarity (alternative method)
     * @param {string} userCode - User's submitted code
     * @param {string} referenceCode - Reference solution code
     * @param {string} language - Programming language
     * @returns {number} Accuracy percentage (0-100)
     */
    calculateCharacterSimilarity(userCode, referenceCode, language) {
        const normalizedUser = this.normalizeCode(userCode, language);
        const normalizedReference = this.normalizeCode(referenceCode, language);

        if (normalizedUser === normalizedReference) {
            return 100;
        }

        const minLength = Math.min(normalizedUser.length, normalizedReference.length);
        const maxLength = Math.max(normalizedUser.length, normalizedReference.length);

        if (maxLength === 0) {
            return 0;
        }

        let matchingChars = 0;
        for (let i = 0; i < minLength; i++) {
            if (normalizedUser[i] === normalizedReference[i]) {
                matchingChars++;
            }
        }

        const similarity = (matchingChars / maxLength) * 100;
        return Math.round(similarity * 100) / 100;
    }

    /**
     * Get detailed comparison result
     * @param {string} userCode - User's submitted code
     * @param {string} referenceCode - Reference solution code
     * @param {string} language - Programming language
     * @returns {Object} Detailed comparison result
     */
    getDetailedComparison(userCode, referenceCode, language) {
        const accuracy = this.calculateAccuracy(userCode, referenceCode, language);
        const normalizedUser = this.normalizeCode(userCode, language);
        const normalizedReference = this.normalizeCode(referenceCode, language);

        return {
            accuracyPercentage: accuracy,
            isPerfectMatch: accuracy === 100,
            userCodeLength: userCode.length,
            referenceCodeLength: referenceCode.length,
            normalizedUserLength: normalizedUser.length,
            normalizedReferenceLength: normalizedReference.length,
            status: accuracy === 100 ? 'Code has passed' : 'Code not passed'
        };
    }
}

module.exports = CodeComparison;

