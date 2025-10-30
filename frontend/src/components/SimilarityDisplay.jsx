import React, { useState } from 'react';

const SimilarityDisplay = ({ similarityData, isVisible = true }) => {
    const [showDetails, setShowDetails] = useState(false);

    if (!isVisible || !similarityData) {
        return null;
    }

    const { similarityScore, similarityBreakdown, codeAnalysis, referenceSolution } = similarityData;

    // Determine color based on similarity score
    const getScoreColor = (score) => {
        if (score >= 80) return 'text-green-600 dark:text-green-400';
        if (score >= 60) return 'text-yellow-600 dark:text-yellow-400';
        if (score >= 40) return 'text-orange-600 dark:text-orange-400';
        return 'text-red-600 dark:text-red-400';
    };

    const getScoreBackground = (score) => {
        if (score >= 80) return 'bg-green-100 dark:bg-green-900/30';
        if (score >= 60) return 'bg-yellow-100 dark:bg-yellow-900/30';
        if (score >= 40) return 'bg-orange-100 dark:bg-orange-900/30';
        return 'bg-red-100 dark:bg-red-900/30';
    };

    const getProgressBarColor = (score) => {
        if (score >= 80) return 'bg-green-500';
        if (score >= 60) return 'bg-yellow-500';
        if (score >= 40) return 'bg-orange-500';
        return 'bg-red-500';
    };

    const ProgressBar = ({ value, label, color }) => (
        <div className="mb-3">
            <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-700 dark:text-gray-300">{label}</span>
                <span className={`font-medium ${getScoreColor(value)}`}>{value}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                    className={`h-2 rounded-full transition-all duration-500 ${color}`}
                    style={{ width: `${value}%` }}
                ></div>
            </div>
        </div>
    );

    const ScoreCard = ({ title, score, description, icon }) => (
        <div className={`p-4 rounded-lg border ${getScoreBackground(score)} border-gray-200 dark:border-gray-600`}>
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                    <span className="text-lg">{icon}</span>
                    <h4 className="font-medium text-gray-900 dark:text-gray-100">{title}</h4>
                </div>
                <span className={`text-xl font-bold ${getScoreColor(score)}`}>{score}%</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
        </div>
    );

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-6 mt-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                        <span className="text-xl">🔍</span>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                            Code Similarity Analysis
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Comparison with optimal reference solution
                        </p>
                    </div>
                </div>
                <button
                    onClick={() => setShowDetails(!showDetails)}
                    className="px-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors duration-200"
                >
                    {showDetails ? 'Hide Details' : 'Show Details'}
                </button>
            </div>

            {/* Overall Similarity Score */}
            <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                    <h4 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                        Overall Similarity
                    </h4>
                    <span className={`text-2xl font-bold ${getScoreColor(similarityScore)}`}>
                        {similarityScore}%
                    </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
                    <div
                        className={`h-4 rounded-full transition-all duration-1000 ${getProgressBarColor(similarityScore)}`}
                        style={{ width: `${similarityScore}%` }}
                    ></div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    {similarityScore >= 80 && "Excellent! Your approach closely matches the optimal solution."}
                    {similarityScore >= 60 && similarityScore < 80 && "Good! Your solution has strong similarities to the optimal approach."}
                    {similarityScore >= 40 && similarityScore < 60 && "Fair. Your solution shares some patterns with the optimal approach."}
                    {similarityScore < 40 && "Your approach differs significantly from the optimal solution. Consider reviewing the reference approach."}
                </p>
            </div>

            {/* Breakdown Scores */}
            {similarityBreakdown && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <ScoreCard
                        title="Token Similarity"
                        score={similarityBreakdown.tokenSimilarity}
                        description="Code structure and syntax patterns"
                        icon="🔤"
                    />
                    <ScoreCard
                        title="Structural Similarity"
                        score={similarityBreakdown.structuralSimilarity}
                        description="Control flow and organization"
                        icon="🏗️"
                    />
                    <ScoreCard
                        title="Algorithmic Similarity"
                        score={similarityBreakdown.algorithmicSimilarity}
                        description="Algorithm approach and data structures"
                        icon="⚡"
                    />
                </div>
            )}

            {/* Detailed Analysis */}
            {showDetails && (
                <div className="space-y-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                    {/* Code Analysis */}
                    {codeAnalysis && (
                        <div>
                            <h4 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
                                Code Analysis
                            </h4>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                                    <div className="text-sm text-gray-600 dark:text-gray-400">Lines of Code</div>
                                    <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                        {codeAnalysis.linesOfCode}
                                    </div>
                                </div>
                                <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                                    <div className="text-sm text-gray-600 dark:text-gray-400">Complexity</div>
                                    <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                        {codeAnalysis.cyclomaticComplexity}
                                    </div>
                                </div>
                                <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                                    <div className="text-sm text-gray-600 dark:text-gray-400">Functions</div>
                                    <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                        {codeAnalysis.functionCount}
                                    </div>
                                </div>
                                <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                                    <div className="text-sm text-gray-600 dark:text-gray-400">Quality</div>
                                    <div className={`text-lg font-semibold ${
                                        codeAnalysis.codeQuality === 'Excellent' ? 'text-green-600 dark:text-green-400' :
                                        codeAnalysis.codeQuality === 'Good' ? 'text-blue-600 dark:text-blue-400' :
                                        codeAnalysis.codeQuality === 'Fair' ? 'text-yellow-600 dark:text-yellow-400' :
                                        'text-red-600 dark:text-red-400'
                                    }`}>
                                        {codeAnalysis.codeQuality}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Data Structures and Patterns */}
                    {codeAnalysis && (codeAnalysis.dataStructuresUsed?.length > 0 || codeAnalysis.algorithmPatterns?.length > 0) && (
                        <div>
                            <h4 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
                                Detected Patterns
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {codeAnalysis.dataStructuresUsed?.length > 0 && (
                                    <div>
                                        <h5 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Data Structures</h5>
                                        <div className="flex flex-wrap gap-2">
                                            {codeAnalysis.dataStructuresUsed.map((ds, index) => (
                                                <span
                                                    key={index}
                                                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-sm rounded-full"
                                                >
                                                    {ds}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {codeAnalysis.algorithmPatterns?.length > 0 && (
                                    <div>
                                        <h5 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Algorithm Patterns</h5>
                                        <div className="flex flex-wrap gap-2">
                                            {codeAnalysis.algorithmPatterns.map((pattern, index) => (
                                                <span
                                                    key={index}
                                                    className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-sm rounded-full"
                                                >
                                                    {pattern.replace('_', ' ')}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Reference Solution Info */}
                    {referenceSolution && (
                        <div>
                            <h4 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
                                Reference Solution
                            </h4>
                            <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <div className="text-sm text-gray-600 dark:text-gray-400">Time Complexity</div>
                                        <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                            {referenceSolution.timeComplexity}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-600 dark:text-gray-400">Space Complexity</div>
                                        <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                            {referenceSolution.spaceComplexity}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-600 dark:text-gray-400">Algorithm Type</div>
                                        <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                            {referenceSolution.algorithmType?.replace('_', ' ')}
                                        </div>
                                    </div>
                                </div>
                                {referenceSolution.description && (
                                    <div className="mt-4">
                                        <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Approach</div>
                                        <p className="text-gray-900 dark:text-gray-100">{referenceSolution.description}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Matched and Missed Patterns */}
                    {similarityBreakdown?.details && (
                        <div>
                            <h4 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
                                Pattern Analysis
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {similarityBreakdown.details.matchedPatterns?.length > 0 && (
                                    <div>
                                        <h5 className="font-medium text-green-600 dark:text-green-400 mb-2">✅ Matched Patterns</h5>
                                        <ul className="space-y-1">
                                            {similarityBreakdown.details.matchedPatterns.map((pattern, index) => (
                                                <li key={index} className="text-sm text-gray-700 dark:text-gray-300">
                                                    • {pattern.replace('_', ' ')}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                                {similarityBreakdown.details.missedPatterns?.length > 0 && (
                                    <div>
                                        <h5 className="font-medium text-orange-600 dark:text-orange-400 mb-2">⚠️ Missed Patterns</h5>
                                        <ul className="space-y-1">
                                            {similarityBreakdown.details.missedPatterns.map((pattern, index) => (
                                                <li key={index} className="text-sm text-gray-700 dark:text-gray-300">
                                                    • {pattern.replace('_', ' ')}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default SimilarityDisplay;
