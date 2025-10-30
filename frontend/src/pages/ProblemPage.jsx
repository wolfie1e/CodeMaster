import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import io from 'socket.io-client';
import SimpleCodeEditor from '../components/SimpleCodeEditor';

const ProblemPage = () => {
    const { id } = useParams();
    const [problem, setProblem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [code, setCode] = useState('');
    const [language, setLanguage] = useState('python');
    const [submissionStatus, setSubmissionStatus] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [testResults, setTestResults] = useState([]);
    const [progress, setProgress] = useState(null);
    const [executionTime, setExecutionTime] = useState(null);
    const socketRef = useRef(null);
    const currentSubmissionRef = useRef(null);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    // Handle window resize for responsive design
    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const fetchProblem = async () => {
            try {
                const res = await api.get(`/problems/${id}`);
                setProblem(res.data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch problem.');
                setLoading(false);
            }
        };

        fetchProblem();

        // Initialize Socket.IO connection to backend server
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

        return () => {
            if (socketRef.current) {
                socketRef.current.disconnect();
            }
        };
    }, [id]);

    // Setup socket listeners for real-time updates
    useEffect(() => {
        if (!socketRef.current || !currentSubmissionRef.current) return;

        const socket = socketRef.current;

        socket.on('submission-update', (data) => {
            console.log('Received submission update:', data);
            if (data.submissionId === currentSubmissionRef.current) {
                console.log('Processing update for current submission');

                // Safely set status
                if (data.status) {
                    setSubmissionStatus(data.status);
                }

                // Show message if available
                if (data.message) {
                    toast.info(data.message, { position: "top-center" });
                }

                // Update progress if available
                if (data.progress) {
                    setProgress(data.progress);
                }

                // Add individual test case result
                if (data.testCaseResult) {
                    setTestResults(prev => [...prev, data.testCaseResult]);
                }

                // Handle final result
                if (data.result) {
                    console.log('Received final result:', data.result);

                    // Safely extract result data with defaults
                    const testResults = Array.isArray(data.result.testResults) ? data.result.testResults : [];
                    const executionTime = data.result.executionTime || 0;
                    const accuracyPercentage = data.result.accuracyPercentage || data.result.score || 0;

                    setTestResults(testResults);
                    setExecutionTime(executionTime);
                    setSubmitting(false);

                    // Show final result notification with metrics
                    if (data.status === 'Accepted') {
                        const message = data.message || 'All test cases passed!';
                        toast.success(`✅ ${message} (${accuracyPercentage}% accuracy, ${executionTime}ms)`, {
                            position: "top-center",
                            autoClose: 5000
                        });
                    } else if (data.status === 'Wrong Answer') {
                        const passedCount = testResults.filter(t => t.passed).length;
                        const totalCount = testResults.length;
                        toast.error(`❌ ${data.message || 'Some test cases failed'} (${passedCount}/${totalCount} passed)`, {
                            position: "top-center",
                            autoClose: 5000
                        });
                    } else {
                        toast.error(`❌ ${data.message || 'Submission failed'}`, {
                            position: "top-center",
                            autoClose: 5000
                        });
                    }
                }
            }
        });

        return () => {
            socket.off('submission-update');
        };
    }, [currentSubmissionRef.current]);

    const handleCodeChange = (e) => {
        setCode(e.target.value);
    };

    const handleLanguageChange = (e) => {
        setLanguage(e.target.value);
    };

    const handleSubmit = async () => {
        if (!localStorage.getItem('token')) {
            toast.info('Please log in to submit a solution.', { position: "top-center" });
            return;
        }

        if (!code.trim()) {
            toast.error('Please write some code before submitting.', { position: "top-center" });
            return;
        }

        try {
            setSubmitting(true);
            setSubmissionStatus('Submitting...');
            setTestResults([]);
            setProgress(null);
            setExecutionTime(null);

            const res = await api.post('/submissions', {
                problemId: id,
                language,
                code,
            });

            // Store current submission ID for socket updates
            currentSubmissionRef.current = res.data.submissionId;

            // Join the submission room for real-time updates
            if (socketRef.current) {
                socketRef.current.emit('join-submission', res.data.submissionId);
            }

            toast.success('Code submitted successfully! Processing...', { position: "top-center" });
        } catch (err) {
            setSubmitting(false);
            setSubmissionStatus('Submission failed.');

            // Handle authentication errors
            if (err.response?.status === 401) {
                toast.error('Please log in to submit your solution.', { position: "top-center" });
                // Redirect to login page after a short delay
                setTimeout(() => {
                    window.location.href = '/login';
                }, 2000);
            } else {
                const errorMessage = err.response?.data?.msg || err.response?.data?.message || 'Failed to submit code. Please try again.';
                toast.error(errorMessage, { position: "top-center" });
            }
        }
    };

    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'Easy': return '#27ae60';
            case 'Medium': return '#f39c12';
            case 'Hard': return '#e74c3c';
            default: return '#7f8c8d';
        }
    };

    if (loading) return (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '1.2rem', color: '#7f8c8d' }}>Loading problem...</div>
        </div>
    );

    if (error) return (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '1.2rem', color: '#e74c3c' }}>Error: {error}</div>
        </div>
    );

    if (!problem) return (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '1.2rem', color: '#7f8c8d' }}>Problem not found.</div>
        </div>
    );

    const isMobile = windowWidth < 768;
    const isTablet = windowWidth >= 768 && windowWidth < 1024;
    const isDesktop = windowWidth >= 1024;

    return (
        <div className="container" style={{
            minHeight: '100vh',
            backgroundColor: '#f5f5f5',
            paddingTop: '1rem',
            paddingBottom: '2rem'
        }}>
            <ToastContainer />

            {/* Responsive Layout */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: isDesktop ? '1fr 1fr' : '1fr',
                gap: isMobile ? '1rem' : '1.5rem',
                width: '100%'
            }}>

                {/* Problem Description Panel */}
                <div style={{
                    backgroundColor: 'white',
                    padding: isMobile ? '1rem' : '2rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    overflow: 'auto',
                    order: isMobile ? 2 : 1
                }}>
                <div style={{ marginBottom: '1.5rem' }}>
                    <h1 style={{ color: '#2c3e50', marginBottom: '0.5rem' }}>{problem.title}</h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <span style={{
                            color: getDifficultyColor(problem.difficulty),
                            fontWeight: 'bold',
                            fontSize: '1rem'
                        }}>
                            {problem.difficulty}
                        </span>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            {problem.topics.map((topic, index) => (
                                <span
                                    key={index}
                                    style={{
                                        backgroundColor: '#ecf0f1',
                                        color: '#2c3e50',
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '12px',
                                        fontSize: '0.8rem',
                                        fontWeight: '500'
                                    }}
                                >
                                    {topic}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>Description</h3>
                    <p style={{ lineHeight: '1.6', color: '#34495e' }}>{problem.description}</p>
                </div>

                <div>
                    <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>Examples</h3>
                    {problem.examples.map((ex, index) => (
                        <div key={index} style={{
                            marginBottom: '1.5rem',
                            padding: '1rem',
                            backgroundColor: '#f8f9fa',
                            borderRadius: '6px',
                            border: '1px solid #e9ecef'
                        }}>
                            <h4 style={{ color: '#2c3e50', marginBottom: '0.5rem' }}>Example {index + 1}</h4>
                            <div style={{ marginBottom: '0.5rem' }}>
                                <strong style={{ color: '#2c3e50' }}>Input:</strong>
                                <code style={{
                                    backgroundColor: '#e9ecef',
                                    padding: '0.2rem 0.4rem',
                                    borderRadius: '3px',
                                    marginLeft: '0.5rem',
                                    fontFamily: 'monospace'
                                }}>
                                    {ex.input}
                                </code>
                            </div>
                            <div style={{ marginBottom: '0.5rem' }}>
                                <strong style={{ color: '#2c3e50' }}>Output:</strong>
                                <code style={{
                                    backgroundColor: '#e9ecef',
                                    padding: '0.2rem 0.4rem',
                                    borderRadius: '3px',
                                    marginLeft: '0.5rem',
                                    fontFamily: 'monospace'
                                }}>
                                    {ex.output}
                                </code>
                            </div>
                            {ex.explanation && (
                                <div>
                                    <strong style={{ color: '#2c3e50' }}>Explanation:</strong>
                                    <span style={{ marginLeft: '0.5rem', color: '#34495e' }}>{ex.explanation}</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

                {/* Code Editor Panel */}
                <div style={{
                    backgroundColor: 'white',
                    padding: isMobile ? '1rem' : '2rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    order: isMobile ? 1 : 2,
                    minHeight: isMobile ? '60vh' : 'auto'
                }}>
                <div style={{ marginBottom: '1rem' }}>
                    <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>Submit Your Code</h3>
                    <select
                        value={language}
                        onChange={handleLanguageChange}
                        style={{
                            padding: '0.5rem',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            marginBottom: '1rem'
                        }}
                    >
                        <option value="cpp">C++</option>
                        <option value="java">Java</option>
                        <option value="python">Python</option>
                        <option value="c">C</option>
                    </select>
                </div>

                <SimpleCodeEditor
                    value={code}
                    onChange={setCode}
                    language={language}
                    placeholder="Write your code here..."
                    className="flex-1"
                />

                <div style={{ marginTop: '1rem' }}>
                    <button
                        onClick={handleSubmit}
                        disabled={submitting}
                        style={{
                            backgroundColor: submitting ? '#95a5a6' : '#3498db',
                            color: 'white',
                            border: 'none',
                            padding: isMobile ? '0.75rem 1.5rem' : '0.75rem 2rem',
                            borderRadius: '4px',
                            fontSize: isMobile ? '0.9rem' : '1rem',
                            cursor: submitting ? 'not-allowed' : 'pointer',
                            fontWeight: 'bold',
                            transition: 'background-color 0.3s',
                            width: isMobile ? '100%' : 'auto'
                        }}
                        onMouseOver={(e) => !submitting && (e.target.style.backgroundColor = '#2980b9')}
                        onMouseOut={(e) => !submitting && (e.target.style.backgroundColor = '#3498db')}
                    >
                        {submitting ? 'Processing...' : 'Submit Solution'}
                    </button>

                    {/* Submission Status */}
                    {submissionStatus && (
                        <div style={{
                            marginTop: '1rem',
                            padding: '0.75rem',
                            backgroundColor: submissionStatus === 'Accepted' ? '#d4edda' :
                                           submissionStatus.includes('Error') || submissionStatus === 'Wrong Answer' ? '#f8d7da' : '#e8f4fd',
                            border: `1px solid ${submissionStatus === 'Accepted' ? '#c3e6cb' :
                                                submissionStatus.includes('Error') || submissionStatus === 'Wrong Answer' ? '#f5c6cb' : '#bee5eb'}`,
                            borderRadius: '4px',
                            color: submissionStatus === 'Accepted' ? '#155724' :
                                   submissionStatus.includes('Error') || submissionStatus === 'Wrong Answer' ? '#721c24' : '#0c5460'
                        }}>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                                <div>
                                    <strong>Status:</strong> {submissionStatus}
                                </div>
                                {executionTime !== null && executionTime !== undefined && (
                                    <div>
                                        <strong>Execution Time:</strong> {executionTime}ms
                                    </div>
                                )}
                                {testResults.length > 0 && (
                                    <div>
                                        <strong>Test Cases:</strong> {testResults.filter(t => t.passed).length}/{testResults.length} passed
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Progress Bar */}
                    {progress && (
                        <div style={{ marginTop: '1rem' }}>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: '0.5rem'
                            }}>
                                <span style={{ fontSize: '0.9rem', color: '#666' }}>
                                    Test Cases: {progress.current}/{progress.total}
                                </span>
                                <span style={{ fontSize: '0.9rem', color: '#666' }}>
                                    {Math.round((progress.current / progress.total) * 100)}%
                                </span>
                            </div>
                            <div style={{
                                width: '100%',
                                height: '8px',
                                backgroundColor: '#e9ecef',
                                borderRadius: '4px',
                                overflow: 'hidden'
                            }}>
                                <div style={{
                                    width: `${(progress.current / progress.total) * 100}%`,
                                    height: '100%',
                                    backgroundColor: '#3498db',
                                    transition: 'width 0.3s ease'
                                }} />
                            </div>
                        </div>
                    )}

                    {/* Test Results */}
                    {testResults.length > 0 && (
                        <div style={{ marginTop: '1rem' }}>
                            <h4 style={{
                                color: '#2c3e50',
                                marginBottom: '0.5rem',
                                fontSize: isMobile ? '1rem' : '1.1rem'
                            }}>Test Results</h4>
                            <div style={{
                                maxHeight: isMobile ? '150px' : '200px',
                                overflowY: 'auto'
                            }}>
                                {testResults.map((result, index) => (
                                    <div key={index} style={{
                                        display: 'flex',
                                        padding: isMobile ? '0.4rem' : '0.5rem',
                                        marginBottom: '0.25rem',
                                        backgroundColor: result.passed ? '#d4edda' : '#f8d7da',
                                        border: `1px solid ${result.passed ? '#c3e6cb' : '#f5c6cb'}`,
                                        borderRadius: '4px',
                                        fontSize: isMobile ? '0.8rem' : '0.9rem',
                                        flexDirection: isMobile ? 'column' : 'row',
                                        alignItems: isMobile ? 'flex-start' : 'center'
                                    }}>
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            width: isMobile ? '100%' : 'auto',
                                            marginBottom: isMobile ? '0.25rem' : '0'
                                        }}>
                                            <span style={{
                                                color: result.passed ? '#155724' : '#721c24',
                                                fontWeight: 'bold',
                                                marginRight: '0.5rem'
                                            }}>
                                                {result.passed ? '✅' : '❌'}
                                            </span>
                                            <span style={{ flex: 1 }}>
                                                Test Case {result.testCase}: {result.passed ? 'PASSED' : 'FAILED'}
                                            </span>
                                        </div>
                                        <span style={{
                                            color: '#666',
                                            fontSize: isMobile ? '0.7rem' : '0.8rem',
                                            alignSelf: isMobile ? 'flex-end' : 'auto'
                                        }}>
                                            {result.executionTime}ms
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            </div>
        </div>
    );
};

export default ProblemPage;