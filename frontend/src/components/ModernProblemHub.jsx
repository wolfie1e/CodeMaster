import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner, { CardSkeleton } from './LoadingSpinner';
import { useTheme } from '../contexts/ThemeContext';

const ModernProblemHub = () => {
    const [problems, setProblems] = useState([]);
    const [filteredProblems, setFilteredProblems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [difficultyFilter, setDifficultyFilter] = useState('All');
    const [topicFilter, setTopicFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('title');
    const [viewMode, setViewMode] = useState('grid');
    const { isDark } = useTheme();

    useEffect(() => {
        fetchProblems();
    }, []);

    useEffect(() => {
        filterAndSortProblems();
    }, [problems, difficultyFilter, topicFilter, searchTerm, sortBy]);

    const fetchProblems = async () => {
        try {
            const res = await api.get('/problems');
            setProblems(res.data);
        } catch (err) {
            setError('Failed to fetch problems. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    const filterAndSortProblems = () => {
        let filtered = [...problems];

        // Filter by difficulty
        if (difficultyFilter !== 'All') {
            filtered = filtered.filter(problem => problem.difficulty === difficultyFilter);
        }

        // Filter by topic
        if (topicFilter !== 'All') {
            filtered = filtered.filter(problem =>
                problem.topics?.some(topic => topic.toLowerCase().includes(topicFilter.toLowerCase()))
            );
        }

        // Filter by search term
        if (searchTerm) {
            filtered = filtered.filter(problem =>
                problem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                problem.description.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Sort problems
        filtered.sort((a, b) => {
            switch (sortBy) {
                case 'title':
                    return a.title.localeCompare(b.title);
                case 'difficulty':
                    const difficultyOrder = { 'Easy': 1, 'Medium': 2, 'Hard': 3 };
                    return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
                case 'newest':
                    return new Date(b.createdAt) - new Date(a.createdAt);
                default:
                    return 0;
            }
        });

        setFilteredProblems(filtered);
    };

    const getDifficultyConfig = (difficulty) => {
        const configs = {
            Easy: { color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/20', icon: '🟢' },
            Medium: { color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-100 dark:bg-yellow-900/20', icon: '🟡' },
            Hard: { color: 'text-red-600 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/20', icon: '🔴' }
        };
        return configs[difficulty] || { color: 'text-gray-600', bg: 'bg-gray-100', icon: '⚪' };
    };

    const getUniqueTopics = () => {
        const topics = new Set();
        problems.forEach(problem => {
            problem.topics?.forEach(topic => topics.add(topic));
        });
        return Array.from(topics).sort();
    };

    const ProblemCard = ({ problem }) => {
        const difficultyConfig = getDifficultyConfig(problem.difficulty);
        
        return (
            <Link
                to={`/problems/${problem._id}`}
                className="block bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 border border-gray-200 dark:border-gray-700 group hover:scale-105"
            >
                <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 mb-2">
                            {problem.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
                            {problem.description}
                        </p>
                    </div>
                    <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium ${difficultyConfig.bg} ${difficultyConfig.color} ml-4`}>
                        <span>{difficultyConfig.icon}</span>
                        <span>{problem.difficulty}</span>
                    </div>
                </div>
                
                <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                        {problem.topics?.slice(0, 3).map((topic, index) => (
                            <span
                                key={index}
                                className="px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs rounded-full"
                            >
                                {topic}
                            </span>
                        ))}
                        {problem.topics?.length > 3 && (
                            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                                +{problem.topics.length - 3}
                            </span>
                        )}
                    </div>
                    
                    <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                        <span>👥 {problem.submissions || 0}</span>
                        <span>✅ {problem.acceptanceRate || 0}%</span>
                    </div>
                </div>
            </Link>
        );
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-8">
                        <div className="w-64 h-8 bg-gray-300 dark:bg-gray-600 rounded animate-pulse mb-2" />
                        <div className="w-96 h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {Array.from({ length: 9 }, (_, i) => (
                            <CardSkeleton key={i} />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl mb-4">😞</div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                        Failed to Load Problems
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                        {error}
                    </p>
                    <button
                        onClick={fetchProblems}
                        className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                        Problem Collection
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 text-lg">
                        Challenge yourself with {problems.length} coding problems
                    </p>
                </div>

                {/* Filters and Search */}
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft border border-gray-200 dark:border-gray-700 mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                        {/* Search */}
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search problems..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                            />
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="text-gray-400">🔍</span>
                            </div>
                        </div>

                        {/* Difficulty Filter */}
                        <select
                            value={difficultyFilter}
                            onChange={(e) => setDifficultyFilter(e.target.value)}
                            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                        >
                            <option value="All">All Difficulties</option>
                            <option value="Easy">🟢 Easy</option>
                            <option value="Medium">🟡 Medium</option>
                            <option value="Hard">🔴 Hard</option>
                        </select>

                        {/* Topic Filter */}
                        <select
                            value={topicFilter}
                            onChange={(e) => setTopicFilter(e.target.value)}
                            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                        >
                            <option value="All">All Topics</option>
                            {getUniqueTopics().map(topic => (
                                <option key={topic} value={topic}>{topic}</option>
                            ))}
                        </select>

                        {/* Sort */}
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                        >
                            <option value="title">Sort by Title</option>
                            <option value="difficulty">Sort by Difficulty</option>
                            <option value="newest">Sort by Newest</option>
                        </select>
                    </div>

                    {/* Results Summary */}
                    <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                            Showing {filteredProblems.length} of {problems.length} problems
                        </div>
                        
                        <div className="flex items-center space-x-2">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-2 rounded-lg transition-colors duration-200 ${
                                    viewMode === 'grid'
                                        ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                                        : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                                }`}
                            >
                                ⊞
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`p-2 rounded-lg transition-colors duration-200 ${
                                    viewMode === 'list'
                                        ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                                        : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                                }`}
                            >
                                ☰
                            </button>
                        </div>
                    </div>
                </div>

                {/* Problems Grid */}
                {filteredProblems.length > 0 ? (
                    <div className={`grid gap-6 ${
                        viewMode === 'grid' 
                            ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                            : 'grid-cols-1'
                    }`}>
                        {filteredProblems.map(problem => (
                            <ProblemCard key={problem._id} problem={problem} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <div className="text-6xl mb-4">🔍</div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                            No Problems Found
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-6">
                            Try adjusting your filters or search terms
                        </p>
                        <button
                            onClick={() => {
                                setSearchTerm('');
                                setDifficultyFilter('All');
                                setTopicFilter('All');
                            }}
                            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ModernProblemHub;
