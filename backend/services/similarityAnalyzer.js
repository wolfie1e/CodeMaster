/**
 * Code Similarity Analysis Engine
 * 
 * This module provides intelligent code comparison functionality that analyzes
 * structural and algorithmic similarity between user submissions and reference solutions.
 */

const ReferenceSolution = require('../models/ReferenceSolution');

class SimilarityAnalyzer {
    constructor() {
        // Language-specific keywords and patterns
        this.languagePatterns = {
            python: {
                keywords: ['def', 'class', 'if', 'else', 'elif', 'for', 'while', 'try', 'except', 'import', 'from', 'return', 'yield', 'lambda', 'with', 'as'],
                dataStructures: ['list', 'dict', 'set', 'tuple', 'deque', 'defaultdict', 'Counter', 'heapq'],
                controlFlow: ['if', 'else', 'elif', 'for', 'while', 'break', 'continue', 'pass'],
                functions: ['len', 'range', 'enumerate', 'zip', 'map', 'filter', 'sorted', 'max', 'min', 'sum']
            },
            java: {
                keywords: ['public', 'private', 'protected', 'static', 'final', 'class', 'interface', 'extends', 'implements', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'return', 'try', 'catch', 'finally', 'throw', 'throws'],
                dataStructures: ['ArrayList', 'LinkedList', 'HashMap', 'HashSet', 'TreeMap', 'TreeSet', 'Stack', 'Queue', 'PriorityQueue', 'Array'],
                controlFlow: ['if', 'else', 'for', 'while', 'do', 'switch', 'break', 'continue'],
                functions: ['Math.max', 'Math.min', 'Collections.sort', 'Arrays.sort', 'String.valueOf', 'Integer.parseInt']
            },
            cpp: {
                keywords: ['public', 'private', 'protected', 'class', 'struct', 'namespace', 'using', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'return', 'try', 'catch', 'throw'],
                dataStructures: ['vector', 'list', 'deque', 'set', 'map', 'unordered_set', 'unordered_map', 'stack', 'queue', 'priority_queue', 'array'],
                controlFlow: ['if', 'else', 'for', 'while', 'do', 'switch', 'break', 'continue'],
                functions: ['std::max', 'std::min', 'std::sort', 'std::find', 'std::count', 'std::accumulate']
            },
            c: {
                keywords: ['int', 'char', 'float', 'double', 'void', 'struct', 'union', 'enum', 'typedef', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'return'],
                dataStructures: ['array', 'struct', 'union', 'pointer'],
                controlFlow: ['if', 'else', 'for', 'while', 'do', 'switch', 'break', 'continue'],
                functions: ['printf', 'scanf', 'malloc', 'free', 'strlen', 'strcpy', 'strcmp', 'memcpy']
            }
        };

        // Algorithm pattern signatures
        this.algorithmPatterns = {
            two_pointers: ['left', 'right', 'start', 'end', 'i', 'j', 'while.*<', 'while.*<='],
            sliding_window: ['window', 'left', 'right', 'start', 'end', 'maxLen', 'minLen'],
            binary_search: ['left', 'right', 'mid', 'while.*<=', 'target'],
            dynamic_programming: ['dp', 'memo', 'cache', 'prev', 'current'],
            dfs: ['dfs', 'recursive', 'visited', 'stack'],
            bfs: ['bfs', 'queue', 'level', 'visited'],
            greedy: ['sort', 'min', 'max', 'optimal'],
            backtracking: ['backtrack', 'path', 'visited', 'recursive']
        };
    }

    /**
     * Main similarity analysis function
     * @param {string} userCode - User's submitted code
     * @param {string} language - Programming language
     * @param {string} problemId - Problem ID to find reference solution
     * @returns {Object} Similarity analysis results
     */
    async analyzeSimilarity(userCode, language, problemId) {
        try {
            // Get reference solution
            const referenceSolution = await ReferenceSolution.findByProblemAndLanguage(problemId, language);
            
            if (!referenceSolution) {
                return {
                    similarityScore: 0,
                    similarityBreakdown: {
                        tokenSimilarity: 0,
                        structuralSimilarity: 0,
                        algorithmicSimilarity: 0,
                        details: {
                            matchedPatterns: [],
                            missedPatterns: [],
                            codeComplexity: 'Unknown',
                            approachType: 'Unknown'
                        }
                    },
                    codeAnalysis: this.analyzeCodeMetrics(userCode, language),
                    error: 'No reference solution found'
                };
            }

            const referenceCode = referenceSolution.solutionCode;

            // Perform three types of analysis
            const tokenSimilarity = this.calculateTokenSimilarity(userCode, referenceCode, language);
            const structuralSimilarity = this.calculateStructuralSimilarity(userCode, referenceCode, language);
            const algorithmicSimilarity = this.calculateAlgorithmicSimilarity(userCode, referenceCode, language);

            // Calculate weighted overall score
            const similarityScore = Math.round(
                tokenSimilarity * 0.3 + 
                structuralSimilarity * 0.4 + 
                algorithmicSimilarity * 0.3
            );

            // Analyze user code metrics
            const codeAnalysis = this.analyzeCodeMetrics(userCode, language);

            // Get detailed analysis
            const details = this.getDetailedAnalysis(userCode, referenceCode, language, referenceSolution);

            return {
                similarityScore,
                similarityBreakdown: {
                    tokenSimilarity: Math.round(tokenSimilarity),
                    structuralSimilarity: Math.round(structuralSimilarity),
                    algorithmicSimilarity: Math.round(algorithmicSimilarity),
                    details
                },
                codeAnalysis,
                referenceSolution: {
                    timeComplexity: referenceSolution.timeComplexity,
                    spaceComplexity: referenceSolution.spaceComplexity,
                    algorithmType: referenceSolution.algorithmType,
                    description: referenceSolution.description
                }
            };

        } catch (error) {
            console.error('Similarity analysis error:', error);
            return {
                similarityScore: 0,
                similarityBreakdown: {
                    tokenSimilarity: 0,
                    structuralSimilarity: 0,
                    algorithmicSimilarity: 0,
                    details: {
                        matchedPatterns: [],
                        missedPatterns: [],
                        codeComplexity: 'Error',
                        approachType: 'Error'
                    }
                },
                codeAnalysis: this.analyzeCodeMetrics(userCode, language),
                error: error.message
            };
        }
    }

    /**
     * Tokenize and normalize code for comparison
     */
    tokenizeCode(code, language) {
        // Remove comments
        let cleanCode = this.removeComments(code, language);
        
        // Normalize whitespace
        cleanCode = cleanCode.replace(/\s+/g, ' ').trim();
        
        // Extract tokens (keywords, operators, identifiers)
        const tokens = cleanCode.match(/\w+|[^\w\s]/g) || [];
        
        // Normalize variable names to generic names
        return this.normalizeVariableNames(tokens, language);
    }

    /**
     * Remove comments based on language
     */
    removeComments(code, language) {
        switch (language) {
            case 'python':
                return code.replace(/#.*$/gm, '').replace(/"""[\s\S]*?"""/g, '').replace(/'''[\s\S]*?'''/g, '');
            case 'java':
            case 'cpp':
            case 'c':
                return code.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
            default:
                return code;
        }
    }

    /**
     * Normalize variable names to reduce noise in comparison
     */
    normalizeVariableNames(tokens, language) {
        const keywords = this.languagePatterns[language]?.keywords || [];
        const normalized = [];
        let varCounter = 0;
        const varMap = new Map();

        for (const token of tokens) {
            if (keywords.includes(token.toLowerCase()) || /^[0-9]+$/.test(token) || token.length === 1) {
                // Keep keywords, numbers, and single characters
                normalized.push(token.toLowerCase());
            } else if (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(token)) {
                // Normalize variable names
                if (!varMap.has(token)) {
                    varMap.set(token, `var${varCounter++}`);
                }
                normalized.push(varMap.get(token));
            } else {
                // Keep operators and punctuation
                normalized.push(token);
            }
        }

        return normalized;
    }

    /**
     * Calculate token-level similarity using sequence matching
     */
    calculateTokenSimilarity(userCode, referenceCode, language) {
        const userTokens = this.tokenizeCode(userCode, language);
        const refTokens = this.tokenizeCode(referenceCode, language);

        if (userTokens.length === 0 || refTokens.length === 0) {
            return 0;
        }

        // Use Longest Common Subsequence (LCS) algorithm
        const lcsLength = this.longestCommonSubsequence(userTokens, refTokens);
        const maxLength = Math.max(userTokens.length, refTokens.length);
        
        return (lcsLength / maxLength) * 100;
    }

    /**
     * Calculate structural similarity (control flow, nesting, etc.)
     */
    calculateStructuralSimilarity(userCode, referenceCode, language) {
        const userStructure = this.extractStructure(userCode, language);
        const refStructure = this.extractStructure(referenceCode, language);

        let score = 0;
        let totalChecks = 0;

        // Compare control flow patterns
        const controlFlowScore = this.compareArrays(userStructure.controlFlow, refStructure.controlFlow);
        score += controlFlowScore * 40;
        totalChecks += 40;

        // Compare function/method structure
        const functionScore = this.compareArrays(userStructure.functions, refStructure.functions);
        score += functionScore * 30;
        totalChecks += 30;

        // Compare nesting depth
        const depthDiff = Math.abs(userStructure.maxDepth - refStructure.maxDepth);
        const depthScore = Math.max(0, 100 - (depthDiff * 20));
        score += depthScore * 30;
        totalChecks += 30;

        return totalChecks > 0 ? score / totalChecks : 0;
    }

    /**
     * Calculate algorithmic approach similarity
     */
    calculateAlgorithmicSimilarity(userCode, referenceCode, language) {
        const userPatterns = this.detectAlgorithmPatterns(userCode, language);
        const refPatterns = this.detectAlgorithmPatterns(referenceCode, language);

        const userDataStructures = this.detectDataStructures(userCode, language);
        const refDataStructures = this.detectDataStructures(referenceCode, language);

        // Compare algorithm patterns
        const patternScore = this.compareArrays(userPatterns, refPatterns) * 60;
        
        // Compare data structure usage
        const dataStructureScore = this.compareArrays(userDataStructures, refDataStructures) * 40;

        return patternScore + dataStructureScore;
    }

    /**
     * Extract structural information from code
     */
    extractStructure(code, language) {
        const structure = {
            controlFlow: [],
            functions: [],
            maxDepth: 0
        };

        const lines = code.split('\n');
        let currentDepth = 0;
        let maxDepth = 0;

        for (const line of lines) {
            const trimmed = line.trim();
            
            // Count nesting depth (simplified)
            const openBraces = (line.match(/[{(]/g) || []).length;
            const closeBraces = (line.match(/[})]/g) || []).length;
            currentDepth += openBraces - closeBraces;
            maxDepth = Math.max(maxDepth, currentDepth);

            // Detect control flow
            if (trimmed.match(/^(if|else|elif|for|while|do|switch|case)/)) {
                structure.controlFlow.push(trimmed.split(/\s+/)[0]);
            }

            // Detect functions/methods
            if (language === 'python' && trimmed.match(/^def\s+\w+/)) {
                structure.functions.push('function');
            } else if ((language === 'java' || language === 'cpp') && trimmed.match(/\w+\s+\w+\s*\(/)) {
                structure.functions.push('method');
            } else if (language === 'c' && trimmed.match(/^\w+\s+\w+\s*\(/)) {
                structure.functions.push('function');
            }
        }

        structure.maxDepth = maxDepth;
        return structure;
    }

    /**
     * Detect algorithm patterns in code
     */
    detectAlgorithmPatterns(code, language) {
        const patterns = [];
        const lowerCode = code.toLowerCase();

        for (const [pattern, signatures] of Object.entries(this.algorithmPatterns)) {
            for (const signature of signatures) {
                if (lowerCode.includes(signature) || new RegExp(signature).test(lowerCode)) {
                    patterns.push(pattern);
                    break;
                }
            }
        }

        return [...new Set(patterns)]; // Remove duplicates
    }

    /**
     * Detect data structures used in code
     */
    detectDataStructures(code, language) {
        const dataStructures = [];
        const lowerCode = code.toLowerCase();
        const languageDS = this.languagePatterns[language]?.dataStructures || [];

        for (const ds of languageDS) {
            if (lowerCode.includes(ds.toLowerCase())) {
                dataStructures.push(ds);
            }
        }

        return dataStructures;
    }

    /**
     * Compare two arrays and return similarity score (0-1)
     */
    compareArrays(arr1, arr2) {
        if (arr1.length === 0 && arr2.length === 0) return 1;
        if (arr1.length === 0 || arr2.length === 0) return 0;

        const set1 = new Set(arr1);
        const set2 = new Set(arr2);
        const intersection = new Set([...set1].filter(x => set2.has(x)));
        const union = new Set([...set1, ...set2]);

        return intersection.size / union.size;
    }

    /**
     * Longest Common Subsequence algorithm
     */
    longestCommonSubsequence(arr1, arr2) {
        const m = arr1.length;
        const n = arr2.length;
        const dp = Array(m + 1).fill().map(() => Array(n + 1).fill(0));

        for (let i = 1; i <= m; i++) {
            for (let j = 1; j <= n; j++) {
                if (arr1[i - 1] === arr2[j - 1]) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }
            }
        }

        return dp[m][n];
    }

    /**
     * Analyze code metrics
     */
    analyzeCodeMetrics(code, language) {
        const lines = code.split('\n').filter(line => line.trim().length > 0);
        const linesOfCode = lines.length;
        
        // Simple cyclomatic complexity (count decision points)
        const decisionPoints = (code.match(/\b(if|else|elif|for|while|case|catch|&&|\|\|)\b/g) || []).length;
        const cyclomaticComplexity = decisionPoints + 1;

        // Count functions/methods
        let functionCount = 0;
        if (language === 'python') {
            functionCount = (code.match(/\bdef\s+\w+/g) || []).length;
        } else if (language === 'java' || language === 'cpp') {
            functionCount = (code.match(/\w+\s+\w+\s*\(/g) || []).length;
        } else if (language === 'c') {
            functionCount = (code.match(/^\w+\s+\w+\s*\(/gm) || []).length;
        }

        // Detect data structures and patterns
        const dataStructuresUsed = this.detectDataStructures(code, language);
        const algorithmPatterns = this.detectAlgorithmPatterns(code, language);

        // Determine code quality based on metrics
        let codeQuality = 'Fair';
        if (cyclomaticComplexity <= 5 && linesOfCode <= 50) {
            codeQuality = 'Excellent';
        } else if (cyclomaticComplexity <= 10 && linesOfCode <= 100) {
            codeQuality = 'Good';
        } else if (cyclomaticComplexity > 20 || linesOfCode > 200) {
            codeQuality = 'Poor';
        }

        return {
            linesOfCode,
            cyclomaticComplexity,
            functionCount,
            dataStructuresUsed,
            algorithmPatterns,
            codeQuality
        };
    }

    /**
     * Get detailed analysis with specific insights
     */
    getDetailedAnalysis(userCode, referenceCode, language, referenceSolution) {
        const userPatterns = this.detectAlgorithmPatterns(userCode, language);
        const refPatterns = this.detectAlgorithmPatterns(referenceCode, language);
        
        const matchedPatterns = userPatterns.filter(p => refPatterns.includes(p));
        const missedPatterns = refPatterns.filter(p => !userPatterns.includes(p));

        const userMetrics = this.analyzeCodeMetrics(userCode, language);
        
        return {
            matchedPatterns,
            missedPatterns,
            codeComplexity: `${userMetrics.cyclomaticComplexity} (${userMetrics.codeQuality})`,
            approachType: referenceSolution.algorithmType || 'Unknown'
        };
    }
}

module.exports = SimilarityAnalyzer;
