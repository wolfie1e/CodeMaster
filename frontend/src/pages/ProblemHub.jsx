import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const ProblemHub = () => {
    const [problems, setProblems] = useState([]);
    const [filteredProblems, setFilteredProblems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [difficultyFilter, setDifficultyFilter] = useState('All');
    const [topicFilter, setTopicFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchProblems = async () => {
            try {
                const res = await api.get('/problems');
                setProblems(res.data);
                setFilteredProblems(res.data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch problems. Please try again later.');
                setLoading(false);
            }
        };

        fetchProblems();
    }, []);

    useEffect(() => {
        let filtered = problems;

        // Filter by difficulty
        if (difficultyFilter !== 'All') {
            filtered = filtered.filter(problem => problem.difficulty === difficultyFilter);
        }

        // Filter by topic
        if (topicFilter !== 'All') {
            filtered = filtered.filter(problem =>
                problem.topics.some(topic => topic.toLowerCase().includes(topicFilter.toLowerCase()))
            );
        }

        // Filter by search term
        if (searchTerm) {
            filtered = filtered.filter(problem =>
                problem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                problem.description.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        setFilteredProblems(filtered);
    }, [problems, difficultyFilter, topicFilter, searchTerm]);

    const getAllTopics = () => {
        const topics = new Set();
        problems.forEach(problem => {
            problem.topics.forEach(topic => topics.add(topic));
        });
        return Array.from(topics).sort();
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
            <div style={{ fontSize: '1.2rem', color: '#7f8c8d' }}>Loading problems...</div>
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
                <h1 style={{ color: '#2c3e50', marginBottom: '1rem' }}>Problem Hub</h1>
                <p style={{ color: '#7f8c8d', fontSize: '1.1rem' }}>
                    Practice coding problems and improve your skills
                </p>
            </div>

            {/* Filters */}
            <div style={{
                display: 'flex',
                gap: '1rem',
                marginBottom: '2rem',
                flexWrap: 'wrap',
                alignItems: 'center',
                padding: '1rem',
                backgroundColor: 'white',
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                <div>
                    <label style={{ marginRight: '0.5rem', fontWeight: 'bold' }}>Search:</label>
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search problems..."
                        style={{
                            padding: '0.5rem',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            minWidth: '200px'
                        }}
                    />
                </div>

                <div>
                    <label style={{ marginRight: '0.5rem', fontWeight: 'bold' }}>Difficulty:</label>
                    <select
                        value={difficultyFilter}
                        onChange={(e) => setDifficultyFilter(e.target.value)}
                        style={{
                            padding: '0.5rem',
                            border: '1px solid #ddd',
                            borderRadius: '4px'
                        }}
                    >
                        <option value="All">All</option>
                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Hard">Hard</option>
                    </select>
                </div>

                <div>
                    <label style={{ marginRight: '0.5rem', fontWeight: 'bold' }}>Topic:</label>
                    <select
                        value={topicFilter}
                        onChange={(e) => setTopicFilter(e.target.value)}
                        style={{
                            padding: '0.5rem',
                            border: '1px solid #ddd',
                            borderRadius: '4px'
                        }}
                    >
                        <option value="All">All Topics</option>
                        {getAllTopics().map(topic => (
                            <option key={topic} value={topic}>{topic}</option>
                        ))}
                    </select>
                </div>

                <div style={{ marginLeft: 'auto', color: '#7f8c8d' }}>
                    {filteredProblems.length} problem{filteredProblems.length !== 1 ? 's' : ''} found
                </div>
            </div>

            {/* Problems Grid */}
            {filteredProblems.length === 0 ? (
                <div style={{
                    textAlign: 'center',
                    padding: '3rem',
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    <p style={{ fontSize: '1.2rem', color: '#7f8c8d' }}>
                        No problems match your current filters.
                    </p>
                </div>
            ) : (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
                    gap: '1.5rem'
                }}>
                    {filteredProblems.map((problem) => (
                        <Link
                            key={problem._id}
                            to={`/problems/${problem._id}`}
                            style={{ textDecoration: 'none' }}
                        >
                            <div style={{
                                backgroundColor: 'white',
                                padding: '1.5rem',
                                borderRadius: '8px',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                                transition: 'transform 0.2s, box-shadow 0.2s',
                                cursor: 'pointer',
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
                            }}
                        >
                            <h3 style={{
                                color: '#2c3e50',
                                marginBottom: '0.5rem',
                                fontSize: '1.2rem'
                            }}>
                                {problem.title}
                            </h3>

                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                marginBottom: '1rem',
                                gap: '1rem'
                            }}>
                                <span style={{
                                    color: getDifficultyColor(problem.difficulty),
                                    fontWeight: 'bold',
                                    fontSize: '0.9rem'
                                }}>
                                    {problem.difficulty}
                                </span>
                            </div>

                            <p style={{
                                color: '#7f8c8d',
                                fontSize: '0.9rem',
                                lineHeight: '1.4',
                                marginBottom: '1rem',
                                flex: 1
                            }}>
                                {problem.description.length > 150
                                    ? problem.description.substring(0, 150) + '...'
                                    : problem.description
                                }
                            </p>

                            <div style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '0.5rem',
                                marginTop: 'auto'
                            }}>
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
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProblemHub;