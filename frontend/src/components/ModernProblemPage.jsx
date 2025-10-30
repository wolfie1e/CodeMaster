import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import io from 'socket.io-client';
import SimpleCodeEditor from './SimpleCodeEditor';
import SubmissionStatus from './SubmissionStatus';
import LoadingSpinner from './LoadingSpinner';
// import SimilarityDisplay from './SimilarityDisplay';
import { useTheme } from '../contexts/ThemeContext';

const ModernProblemPage = () => {
    const { id } = useParams();
    const [problem, setProblem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [code, setCode] = useState('');
    const [language, setLanguage] = useState('python');
    const [submissionStatus, setSubmissionStatus] = useState('idle');
    const [submitting, setSubmitting] = useState(false);
    const [testResults, setTestResults] = useState([]);
    const [progress, setProgress] = useState(0);
    const [executionTime, setExecutionTime] = useState(null);
    const [result, setResult] = useState(null);
    // const [similarityData, setSimilarityData] = useState(null);
    // const [accuracyPercentage, setAccuracyPercentage] = useState(null);
    const [activeTab, setActiveTab] = useState('description');
    const socketRef = useRef(null);
    const currentSubmissionRef = useRef(null);
    const { isDark } = useTheme();

    useEffect(() => {
        fetchProblem();
        initializeSocket();
        return () => {
            if (socketRef.current) {
                socketRef.current.disconnect();
            }
        };
    }, [id]);

    const fetchProblem = async () => {
        try {
            const res = await api.get(`/problems/${id}`);
            setProblem(res.data);
            setCode(getDefaultCode(language));
        } catch (err) {
            setError('Failed to fetch problem.');
        } finally {
            setLoading(false);
        }
    };

    const initializeSocket = () => {
        // Connect to the backend Socket.IO server
        const socketUrl = import.meta.env.VITE_API_URL
            ? import.meta.env.VITE_API_URL.replace('/api', '')
            : 'http://localhost:5001';

        socketRef.current = io(socketUrl, {
            path: '/socket.io',
            transports: ['websocket', 'polling']
        });

        socketRef.current.on('connect', () => {
            console.log('Socket.IO connected:', socketRef.current.id);
        });

        socketRef.current.on('disconnect', () => {
            console.log('Socket.IO disconnected');
        });

        socketRef.current.on('submission-update', (data) => {
            console.log('Received submission update:', data);
            if (data.submissionId === currentSubmissionRef.current) {
                handleSubmissionUpdate(data);
            }
        });
    };

    const handleSubmissionUpdate = (data) => {
        setSubmissionStatus(data.status);
        setProgress(data.progress || 0);

        if (data.result) {
            setResult(data.result);
            setTestResults(data.result.testResults || []);
            setExecutionTime(data.result.executionTime);
            setSubmitting(false);

            // Ignore accuracy and similarity data
        }
    };

    const getDefaultCode = (lang) => {
        const templates = {
            python: `def solution():\n    # Write your code here\n    pass\n\n# Test your solution\nprint(solution())`,
            java: `public class Solution {\n    public static void main(String[] args) {\n        // Write your code here\n        \n    }\n}`,
            cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write your code here\n    \n    return 0;\n}`,
            c: `#include <stdio.h>\n\nint main() {\n    // Write your code here\n    \n    return 0;\n}`
        };
        return templates[lang] || '';
    };

    const handleLanguageChange = (newLanguage) => {
        setLanguage(newLanguage);
        setCode(getDefaultCode(newLanguage));
    };

    const handleSubmit = async () => {
        if (!code.trim()) {
            toast.error('Please write some code before submitting!');
            return;
        }

        try {
            setSubmitting(true);
            setSubmissionStatus('submitting');
            setProgress(10);
            setResult(null);
            setTestResults([]);
            // setSimilarityData(null);
            // setAccuracyPercentage(null);

            const response = await api.post('/submissions', {
                problemId: id,
                language,
                code
            });

            currentSubmissionRef.current = response.data.submissionId;
            setSubmissionStatus('processing');
            setProgress(30);

            // Join the submission room for real-time updates
            if (socketRef.current && socketRef.current.connected) {
                console.log('Joining submission room:', response.data.submissionId);
                socketRef.current.emit('join-submission', response.data.submissionId);
            } else {
                console.error('Socket not connected, cannot join submission room');
            }

            toast.success('Code submitted successfully!');
        } catch (error) {
            console.error('Submission error:', error);
            setSubmitting(false);
            setSubmissionStatus('error');

            // Handle authentication errors
            if (error.response?.status === 401) {
                setResult('Please log in to submit your solution.');
                toast.error('Please log in to submit your solution.', { position: "top-center" });
                // Redirect to login page after a short delay
                setTimeout(() => {
                    window.location.href = '/login';
                }, 2000);
            } else {
                const errorMessage = error.response?.data?.msg || error.response?.data?.message || 'Submission failed';
                setResult(errorMessage);
                toast.error('Failed to submit code. Please try again.');
            }
        }
    };

    const getDifficultyConfig = (difficulty) => {
        const configs = {
            Easy: { color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/20', icon: '🟢' },
            Medium: { color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-100 dark:bg-yellow-900/20', icon: '🟡' },
            Hard: { color: 'text-red-600 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/20', icon: '🔴' }
        };
        return configs[difficulty] || { color: 'text-gray-600', bg: 'bg-gray-100', icon: '⚪' };
    };

    const languages = [
        { value: 'python', label: 'Python', icon: '🐍' },
        { value: 'java', label: 'Java', icon: '☕' },
        { value: 'cpp', label: 'C++', icon: '⚡' },
        { value: 'c', label: 'C', icon: '🔧' }
    ];

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
                <LoadingSpinner size="lg" text="Loading problem..." />
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl mb-4">😞</div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                        Problem Not Found
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                        {error}
                    </p>
                    <Link
                        to="/problems"
                        className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
                    >
                        Browse Problems
                    </Link>
                </div>
            </div>
        );
    }

    const difficultyConfig = getDifficultyConfig(problem.difficulty);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
            <div className="max-w-7xl mx-auto p-6">
                {/* Header */}
                <div className="mb-6">
                    <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
                        <Link to="/problems" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200">
                            Problems
                        </Link>
                        <span>›</span>
                        <span className="text-gray-900 dark:text-gray-100">{problem.title}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                                {problem.title}
                            </h1>
                            <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium ${difficultyConfig.bg} ${difficultyConfig.color}`}>
                                <span>{difficultyConfig.icon}</span>
                                <span>{problem.difficulty}</span>
                            </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                            <button className="p-2 text-gray-500 hover:text-red-500 transition-colors duration-200">
                                ❤️
                            </button>
                            <button className="p-2 text-gray-500 hover:text-blue-500 transition-colors duration-200">
                                🔗
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Left Panel - Problem Description */}
                    <div className="space-y-6">
                        {/* Tabs */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-soft border border-gray-200 dark:border-gray-700">
                            <div className="flex border-b border-gray-200 dark:border-gray-700">
                                {['description', 'examples', 'constraints'].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`px-6 py-3 text-sm font-medium capitalize transition-colors duration-200 ${
                                            activeTab === tab
                                                ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                                                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                                        }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                            
                            <div className="p-6">
                                {activeTab === 'description' && (
                                    <div className="prose dark:prose-invert max-w-none">
                                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                            {problem.description}
                                        </p>
                                    </div>
                                )}
                                
                                {activeTab === 'examples' && (
                                    <div className="space-y-4">
                                        {problem.examples?.map((example, index) => (
                                            <div key={index} className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                                                    Example {index + 1}:
                                                </h4>
                                                <div className="space-y-2 text-sm">
                                                    <div>
                                                        <span className="font-medium text-gray-700 dark:text-gray-300">Input: </span>
                                                        <code className="bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded text-gray-900 dark:text-gray-100">
                                                            {example.input}
                                                        </code>
                                                    </div>
                                                    <div>
                                                        <span className="font-medium text-gray-700 dark:text-gray-300">Output: </span>
                                                        <code className="bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded text-gray-900 dark:text-gray-100">
                                                            {example.output}
                                                        </code>
                                                    </div>
                                                    {example.explanation && (
                                                        <div>
                                                            <span className="font-medium text-gray-700 dark:text-gray-300">Explanation: </span>
                                                            <span className="text-gray-600 dark:text-gray-400">
                                                                {example.explanation}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                
                                {activeTab === 'constraints' && (
                                    <div className="space-y-2">
                                        {problem.constraints?.map((constraint, index) => (
                                            <div key={index} className="flex items-start space-x-2">
                                                <span className="text-blue-500 mt-1">•</span>
                                                <code className="text-sm text-gray-700 dark:text-gray-300">
                                                    {constraint}
                                                </code>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Submission Status */}
                        <SubmissionStatus
                            status={submissionStatus}
                            result={result}
                            progress={progress}
                            testCases={testResults}
                            executionTime={executionTime}
                        />
                        {/* Similarity Analysis disabled */}
                    </div>

                    {/* Right Panel - Code Editor */}
                    <div className="space-y-6">
                        {/* Language Selector */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-soft border border-gray-200 dark:border-gray-700">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                    Code Editor
                                </h3>
                                <div className="flex items-center space-x-2">
                                    {languages.map((lang) => (
                                        <button
                                            key={lang.value}
                                            onClick={() => handleLanguageChange(lang.value)}
                                            className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                                                language === lang.value
                                                    ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                                                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                                            }`}
                                        >
                                            <span>{lang.icon}</span>
                                            <span>{lang.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                            
                            <SimpleCodeEditor
                                value={code}
                                onChange={setCode}
                                language={language}
                                placeholder={`Write your ${language} solution here...`}
                                disabled={submitting}
                            />
                            
                            <div className="flex items-center justify-between mt-4">
                                <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                                    <span>Auto-save enabled</span>
                                    <span>•</span>
                                    <span>Ctrl+Enter to submit</span>
                                </div>
                                
                                <button
                                    onClick={handleSubmit}
                                    disabled={submitting || !code.trim()}
                                    className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                                        submitting || !code.trim()
                                            ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                                            : 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 transform hover:scale-105 shadow-md hover:shadow-lg'
                                    }`}
                                >
                                    {submitting ? (
                                        <div className="flex items-center space-x-2">
                                            <LoadingSpinner size="xs" variant="white" />
                                            <span>Submitting...</span>
                                        </div>
                                    ) : (
                                        'Submit Solution'
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <ToastContainer
                position="bottom-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme={isDark ? 'dark' : 'light'}
            />
        </div>
    );
};

export default ModernProblemPage;
