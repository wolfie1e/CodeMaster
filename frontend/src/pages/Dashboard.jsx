import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Dashboard = () => {
    const [userStats, setUserStats] = useState({
        totalSolved: 0,
        easySolved: 0,
        mediumSolved: 0,
        hardSolved: 0,
        totalSubmissions: 0,
        acceptedSubmissions: 0,
        recentSubmissions: []
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUserStats = async () => {
            try {
                setLoading(true);
                const res = await api.get('/auth/stats');
                setUserStats(res.data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching user stats:', err);
                setError('Failed to fetch user statistics.');
                setLoading(false);
            }
        };

        fetchUserStats();
    }, []);

    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'Easy': return '#27ae60';
            case 'Medium': return '#f39c12';
            case 'Hard': return '#e74c3c';
            default: return '#7f8c8d';
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Accepted': return '#27ae60';
            case 'Wrong Answer': return '#e74c3c';
            case 'Time Limit Exceeded': return '#f39c12';
            case 'Runtime Error': return '#e67e22';
            default: return '#7f8c8d';
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    if (loading) return (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '1.2rem', color: '#7f8c8d' }}>Loading dashboard...</div>
        </div>
    );
    
    if (error) return (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '1.2rem', color: '#e74c3c' }}>Error: {error}</div>
        </div>
    );

    return (
        <div>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ color: '#2c3e50', marginBottom: '0.5rem' }}>Dashboard</h1>
                <p style={{ color: '#7f8c8d', fontSize: '1.1rem' }}>
                    Track your coding progress and achievements
                </p>
            </div>

            {/* Statistics Cards */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
            }}>
                <div style={{
                    backgroundColor: 'white',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    textAlign: 'center'
                }}>
                    <h3 style={{ color: '#2c3e50', marginBottom: '0.5rem' }}>Total Solved</h3>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#3498db' }}>
                        {userStats.totalSolved}
                    </div>
                </div>

                <div style={{
                    backgroundColor: 'white',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    textAlign: 'center'
                }}>
                    <h3 style={{ color: '#2c3e50', marginBottom: '0.5rem' }}>Easy</h3>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#27ae60' }}>
                        {userStats.easySolved}
                    </div>
                </div>

                <div style={{
                    backgroundColor: 'white',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    textAlign: 'center'
                }}>
                    <h3 style={{ color: '#2c3e50', marginBottom: '0.5rem' }}>Medium</h3>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f39c12' }}>
                        {userStats.mediumSolved}
                    </div>
                </div>

                <div style={{
                    backgroundColor: 'white',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    textAlign: 'center'
                }}>
                    <h3 style={{ color: '#2c3e50', marginBottom: '0.5rem' }}>Hard</h3>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#e74c3c' }}>
                        {userStats.hardSolved}
                    </div>
                </div>

                <div style={{
                    backgroundColor: 'white',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    textAlign: 'center'
                }}>
                    <h3 style={{ color: '#2c3e50', marginBottom: '0.5rem' }}>Total Submissions</h3>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#9b59b6' }}>
                        {userStats.totalSubmissions}
                    </div>
                </div>

                <div style={{
                    backgroundColor: 'white',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    textAlign: 'center'
                }}>
                    <h3 style={{ color: '#2c3e50', marginBottom: '0.5rem' }}>Success Rate</h3>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1abc9c' }}>
                        {userStats.totalSubmissions > 0
                            ? Math.round((userStats.acceptedSubmissions / userStats.totalSubmissions) * 100)
                            : 0}%
                    </div>
                </div>
            </div>

            {/* Recent Submissions */}
            <div style={{
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                <h2 style={{ color: '#2c3e50', marginBottom: '1.5rem' }}>Recent Submissions</h2>
                
                {userStats.recentSubmissions.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: '#7f8c8d' }}>
                        No submissions yet. <Link to="/problems" style={{ color: '#3498db' }}>Start solving problems!</Link>
                    </div>
                ) : (
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid #ecf0f1' }}>
                                    <th style={{ padding: '1rem', textAlign: 'left', color: '#2c3e50' }}>Problem</th>
                                    <th style={{ padding: '1rem', textAlign: 'left', color: '#2c3e50' }}>Difficulty</th>
                                    <th style={{ padding: '1rem', textAlign: 'left', color: '#2c3e50' }}>Language</th>
                                    <th style={{ padding: '1rem', textAlign: 'left', color: '#2c3e50' }}>Status</th>
                                    <th style={{ padding: '1rem', textAlign: 'left', color: '#2c3e50' }}>Time</th>
                                    <th style={{ padding: '1rem', textAlign: 'left', color: '#2c3e50' }}>Submitted</th>
                                </tr>
                            </thead>
                            <tbody>
                                {userStats.recentSubmissions.map((submission) => (
                                    <tr key={submission.id} style={{ borderBottom: '1px solid #ecf0f1' }}>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{ color: '#2c3e50', fontWeight: '500' }}>
                                                {submission.problemTitle}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{
                                                color: getDifficultyColor(submission.difficulty),
                                                fontWeight: 'bold'
                                            }}>
                                                {submission.difficulty}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{
                                                backgroundColor: '#ecf0f1',
                                                color: '#2c3e50',
                                                padding: '0.25rem 0.5rem',
                                                borderRadius: '4px',
                                                fontSize: '0.8rem',
                                                fontWeight: 'bold',
                                                textTransform: 'uppercase'
                                            }}>
                                                {submission.language}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{
                                                color: getStatusColor(submission.status),
                                                fontWeight: 'bold'
                                            }}>
                                                {submission.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem', color: '#7f8c8d' }}>
                                            {submission.executionTime ? `${submission.executionTime}ms` : '-'}
                                        </td>
                                        <td style={{ padding: '1rem', color: '#7f8c8d' }}>
                                            {formatDate(submission.submittedAt)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Quick Actions */}
            <div style={{
                marginTop: '2rem',
                display: 'flex',
                gap: '1rem',
                justifyContent: 'center'
            }}>
                <Link 
                    to="/problems" 
                    style={{
                        backgroundColor: '#3498db',
                        color: 'white',
                        padding: '0.75rem 2rem',
                        borderRadius: '4px',
                        textDecoration: 'none',
                        fontWeight: 'bold',
                        transition: 'background-color 0.3s'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#2980b9'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#3498db'}
                >
                    Solve More Problems
                </Link>
            </div>
        </div>
    );
};

export default Dashboard;
