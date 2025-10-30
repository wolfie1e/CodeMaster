import React, { useState, useEffect } from 'react';
import LoadingSpinner, { DotsLoader, ProgressLoader } from './LoadingSpinner';

const SubmissionStatus = ({
    status = 'idle',
    result = null,
    progress = 0,
    testCases = [],
    executionTime = null,
    memoryUsage = null,
    accuracyPercentage = null,
    className = ''
}) => {
    const [animationPhase, setAnimationPhase] = useState(0);

    useEffect(() => {
        if (status === 'processing') {
            const interval = setInterval(() => {
                setAnimationPhase(prev => (prev + 1) % 4);
            }, 800);
            return () => clearInterval(interval);
        }
    }, [status]);

    const getStatusConfig = () => {
        const configs = {
            idle: {
                icon: '⏳',
                title: 'Ready to Submit',
                description: 'Click submit to run your code',
                color: 'gray',
                bgColor: 'bg-gray-50 dark:bg-gray-800',
                borderColor: 'border-gray-200 dark:border-gray-700'
            },
            submitting: {
                icon: '📤',
                title: 'Submitting Code',
                description: 'Sending your solution to the judge...',
                color: 'blue',
                bgColor: 'bg-blue-50 dark:bg-blue-900/20',
                borderColor: 'border-blue-200 dark:border-blue-700'
            },
            Processing: {
                icon: '⚡',
                title: 'Processing Submission',
                description: 'Running your code against test cases...',
                color: 'yellow',
                bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
                borderColor: 'border-yellow-200 dark:border-yellow-700'
            },
            processing: {
                icon: '⚡',
                title: 'Processing Submission',
                description: 'Running your code against test cases...',
                color: 'yellow',
                bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
                borderColor: 'border-yellow-200 dark:border-yellow-700'
            },
            Accepted: {
                icon: '✅',
                title: 'All Tests Passed!',
                description: typeof result === 'string' ? result : (result?.output || 'All test cases passed!'),
                color: 'green',
                bgColor: 'bg-green-50 dark:bg-green-900/20',
                borderColor: 'border-green-200 dark:border-green-700'
            },
            'Wrong Answer': {
                icon: '❌',
                title: 'Tests Failed',
                description: typeof result === 'string' ? result : (result?.output || 'Some test cases failed'),
                color: 'red',
                bgColor: 'bg-red-50 dark:bg-red-900/20',
                borderColor: 'border-red-200 dark:border-red-700'
            },
            'Runtime Error': {
                icon: '💥',
                title: 'Runtime Error',
                description: typeof result === 'string' ? result : (result?.output || 'An error occurred during execution'),
                color: 'red',
                bgColor: 'bg-red-50 dark:bg-red-900/20',
                borderColor: 'border-red-200 dark:border-red-700'
            },
            'Compilation Error': {
                icon: '🔧',
                title: 'Compilation Error',
                description: typeof result === 'string' ? result : (result?.output || 'Code failed to compile'),
                color: 'orange',
                bgColor: 'bg-orange-50 dark:bg-orange-900/20',
                borderColor: 'border-orange-200 dark:border-orange-700'
            },
            'Time Limit Exceeded': {
                icon: '⏱️',
                title: 'Time Limit Exceeded',
                description: typeof result === 'string' ? result : (result?.output || 'Code took too long to execute'),
                color: 'yellow',
                bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
                borderColor: 'border-yellow-200 dark:border-yellow-700'
            },
            completed: {
                icon: '✅',
                title: 'Execution Completed',
                description: typeof result === 'string' ? result : (result?.output || 'Execution completed'),
                color: 'green',
                bgColor: 'bg-green-50 dark:bg-green-900/20',
                borderColor: 'border-green-200 dark:border-green-700'
            },
            error: {
                icon: '💥',
                title: 'Execution Error',
                description: typeof result === 'string' ? result : (result?.output || 'An error occurred during execution'),
                color: 'red',
                bgColor: 'bg-red-50 dark:bg-red-900/20',
                borderColor: 'border-red-200 dark:border-red-700'
            }
        };
        return configs[status] || configs.idle;
    };

    const config = getStatusConfig();

    const renderProcessingSteps = () => {
        const steps = [
            'Compiling code...',
            'Running test cases...',
            'Checking output...',
            'Finalizing results...'
        ];

        return (
            <div className="space-y-2 mt-4">
                {steps.map((step, index) => (
                    <div key={index} className="flex items-center space-x-3">
                        <div className={`
                            w-4 h-4 rounded-full flex items-center justify-center text-xs
                            ${index < animationPhase 
                                ? 'bg-green-500 text-white' 
                                : index === animationPhase 
                                    ? 'bg-yellow-500 text-white animate-pulse' 
                                    : 'bg-gray-300 dark:bg-gray-600'
                            }
                        `}>
                            {index < animationPhase ? '✓' : index === animationPhase ? '⋯' : index + 1}
                        </div>
                        <span className={`
                            text-sm
                            ${index <= animationPhase 
                                ? 'text-gray-900 dark:text-gray-100' 
                                : 'text-gray-500 dark:text-gray-400'
                            }
                        `}>
                            {step}
                        </span>
                    </div>
                ))}
            </div>
        );
    };

    const renderTestCases = () => {
        if (!testCases || testCases.length === 0) return null;

        return (
            <div className="mt-4 space-y-2">
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Test Cases
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {testCases.map((testCase, index) => (
                        <div
                            key={index}
                            className={`
                                p-3 rounded-lg border text-sm
                                ${testCase.passed 
                                    ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700' 
                                    : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700'
                                }
                            `}
                        >
                            <div className="flex items-center justify-between mb-1">
                                <span className="font-medium">
                                    Test Case {index + 1}
                                </span>
                                <span className={`
                                    text-xs px-2 py-1 rounded-full
                                    ${testCase.passed 
                                        ? 'bg-green-100 dark:bg-green-800 text-green-800 dark:text-green-200' 
                                        : 'bg-red-100 dark:bg-red-800 text-red-800 dark:text-red-200'
                                    }
                                `}>
                                    {testCase.passed ? 'PASS' : 'FAIL'}
                                </span>
                            </div>
                            {testCase.executionTime && (
                                <div className="text-xs text-gray-600 dark:text-gray-400">
                                    {testCase.executionTime}ms
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    const renderAccuracyStatus = () => {
        if (accuracyPercentage === null || accuracyPercentage === undefined) return null;

        const isPerfectMatch = accuracyPercentage === 100;
        const statusText = isPerfectMatch ? 'Code has passed' : 'Code not passed';
        const statusColor = isPerfectMatch
            ? 'text-green-600 dark:text-green-400'
            : 'text-orange-600 dark:text-orange-400';
        const bgColor = isPerfectMatch
            ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700'
            : 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-700';
        const icon = isPerfectMatch ? '✅' : '⚠️';

        return (
            <div className={`mt-4 p-4 rounded-lg border-2 ${bgColor}`}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <span className="text-2xl">{icon}</span>
                        <div>
                            <h4 className={`text-lg font-bold ${statusColor}`}>
                                {statusText}
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Code verification against reference solution
                            </p>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className={`text-3xl font-bold ${statusColor}`}>
                            {accuracyPercentage}%
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                            Accuracy
                        </div>
                    </div>
                </div>
                {!isPerfectMatch && (
                    <div className="mt-3 pt-3 border-t border-orange-200 dark:border-orange-700">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            💡 Your code differs from the reference solution. Review the optimal approach for better accuracy.
                        </p>
                    </div>
                )}
            </div>
        );
    };

    const renderMetrics = () => {
        if (!executionTime && !memoryUsage) return null;

        return (
            <div className="mt-4 flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
                {executionTime && (
                    <div className="flex items-center space-x-2">
                        <span className="text-blue-500">⏱️</span>
                        <span>Runtime: {executionTime}ms</span>
                    </div>
                )}
                {memoryUsage && (
                    <div className="flex items-center space-x-2">
                        <span className="text-purple-500">💾</span>
                        <span>Memory: {memoryUsage}MB</span>
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className={`
            p-6 rounded-xl border-2 transition-all duration-300
            ${config.bgColor} ${config.borderColor}
            ${className}
        `}>
            {/* Header */}
            <div className="flex items-center space-x-4">
                <div className="text-3xl animate-bounce-soft">
                    {config.icon}
                </div>
                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {config.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        {config.description}
                    </p>
                </div>
                
                {/* Status Indicator */}
                <div className="flex items-center space-x-2">
                    {status === 'submitting' && <DotsLoader size="sm" variant={config.color} />}
                    {status === 'processing' && <LoadingSpinner size="sm" variant={config.color} />}
                    {status === 'completed' && (
                        <div className={`
                            w-3 h-3 rounded-full
                            ${result?.includes('passed') || result?.includes('success') 
                                ? 'bg-green-500 animate-pulse-soft' 
                                : 'bg-red-500'
                            }
                        `} />
                    )}
                </div>
            </div>

            {/* Progress Bar */}
            {(status === 'submitting' || status === 'processing') && progress > 0 && (
                <div className="mt-4">
                    <ProgressLoader 
                        progress={progress} 
                        variant={config.color}
                        animated={true}
                    />
                </div>
            )}

            {/* Processing Steps */}
            {status === 'processing' && renderProcessingSteps()}

            {/* Test Cases Results */}
            {status === 'completed' && renderTestCases()}

            {/* Accuracy Status - Show for both Accepted and Wrong Answer */}
            {(status === 'completed' || status === 'Accepted' || status === 'Wrong Answer') && renderAccuracyStatus()}

            {/* Performance Metrics */}
            {status === 'completed' && renderMetrics()}

            {/* Error Details */}
            {status === 'error' && result && (
                <div className="mt-4 p-3 bg-red-100 dark:bg-red-900/30 rounded-lg">
                    <pre className="text-sm text-red-800 dark:text-red-200 whitespace-pre-wrap font-mono">
                        {result}
                    </pre>
                </div>
            )}

            {/* Success Animation */}
            {status === 'completed' && (result?.includes('passed') || result?.includes('success')) && (
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-blue-400/20 rounded-xl animate-pulse-soft" />
                </div>
            )}
        </div>
    );
};

export default SubmissionStatus;
