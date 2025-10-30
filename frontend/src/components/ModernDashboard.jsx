import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner, { CardSkeleton } from './LoadingSpinner';
import { useTheme } from '../contexts/ThemeContext';

const ModernDashboard = () => {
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
    const { isDark } = useTheme();

    useEffect(() => {
        fetchUserStats();
    }, []);

    const fetchUserStats = async () => {
        try {
            setLoading(true);
            const res = await api.get('/auth/stats');
            setUserStats(res.data);
        } catch (err) {
            console.error('Error fetching user stats:', err);
            setError('Failed to fetch user statistics.');
        } finally {
            setLoading(false);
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

    const getStatusConfig = (status) => {
        const configs = {
            Accepted: { color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/20', icon: '✅' },
            'Wrong Answer': { color: 'text-red-600 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/20', icon: '❌' },
            'Time Limit Exceeded': { color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-100 dark:bg-yellow-900/20', icon: '⏰' },
            'Runtime Error': { color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-100 dark:bg-orange-900/20', icon: '💥' }
        };
        return configs[status] || { color: 'text-gray-600', bg: 'bg-gray-100', icon: '❓' };
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) return 'Today';
        if (diffDays === 2) return 'Yesterday';
        if (diffDays <= 7) return `${diffDays - 1} days ago`;
        return date.toLocaleDateString();
    };

    const calculateAcceptanceRate = () => {
        if (userStats.totalSubmissions === 0) return 0;
        return Math.round((userStats.acceptedSubmissions / userStats.totalSubmissions) * 100);
    };

    const StatCard = ({ title, value, icon, color, subtitle, trend }) => (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 border border-gray-200 dark:border-gray-700 group hover:scale-105">
            <div className="flex items-center justify-between mb-4">
                <div className={`text-3xl ${color} group-hover:scale-110 transition-transform duration-200`}>
                    {icon}
                </div>
                {trend && (
                    <div className={`text-xs px-2 py-1 rounded-full ${trend > 0 ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}`}>
                        {trend > 0 ? '↗️' : '→'} {Math.abs(trend)}%
                    </div>
                )}
            </div>
            <div className="space-y-1">
                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">
                    {title}
                </h3>
                <div className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                    {value}
                </div>
                {subtitle && (
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        {subtitle}
                    </p>
                )}
            </div>
        </div>
    );

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-8">
                        <div className="w-64 h-8 bg-gray-300 dark:bg-gray-600 rounded animate-pulse mb-2" />
                        <div className="w-96 h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {Array.from({ length: 4 }, (_, i) => (
                            <CardSkeleton key={i} />
                        ))}
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <CardSkeleton className="h-64" />
                        <CardSkeleton className="h-64" />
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
                        Oops! Something went wrong
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                        {error}
                    </p>
                    <button
                        onClick={fetchUserStats}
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
                        Your Coding Journey
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 text-lg">
                        Track your progress and celebrate your achievements
                    </p>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        title="Problems Solved"
                        value={userStats.totalSolved}
                        icon="🎯"
                        color="text-blue-500"
                        subtitle="Keep going!"
                        trend={5}
                    />
                    <StatCard
                        title="Acceptance Rate"
                        value={`${calculateAcceptanceRate()}%`}
                        icon="📈"
                        color="text-green-500"
                        subtitle={`${userStats.acceptedSubmissions}/${userStats.totalSubmissions} submissions`}
                    />
                    <StatCard
                        title="Easy Problems"
                        value={userStats.easySolved}
                        icon="🟢"
                        color="text-green-500"
                        subtitle="Foundation building"
                    />
                    <StatCard
                        title="Hard Problems"
                        value={userStats.hardSolved}
                        icon="🔴"
                        color="text-red-500"
                        subtitle="Challenge accepted!"
                    />
                </div>

                {/* Progress Overview */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    {/* Difficulty Breakdown */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft border border-gray-200 dark:border-gray-700">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                            Difficulty Breakdown
                        </h3>
                        <div className="space-y-4">
                            {[
                                { label: 'Easy', value: userStats.easySolved, total: 50, difficulty: 'Easy' },
                                { label: 'Medium', value: userStats.mediumSolved, total: 30, difficulty: 'Medium' },
                                { label: 'Hard', value: userStats.hardSolved, total: 20, difficulty: 'Hard' }
                            ].map((item) => {
                                const config = getDifficultyConfig(item.difficulty);
                                const percentage = Math.min(100, (item.value / item.total) * 100);
                                
                                return (
                                    <div key={item.label} className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-2">
                                                <span className="text-lg">{config.icon}</span>
                                                <span className="font-medium text-gray-900 dark:text-gray-100">
                                                    {item.label}
                                                </span>
                                            </div>
                                            <span className={`text-sm font-medium ${config.color}`}>
                                                {item.value}/{item.total}
                                            </span>
                                        </div>
                                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                            <div
                                                className={`h-2 rounded-full transition-all duration-500 ${config.color.replace('text-', 'bg-')}`}
                                                style={{ width: `${percentage}%` }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft border border-gray-200 dark:border-gray-700">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                            Recent Submissions
                        </h3>
                        <div className="space-y-3">
                            {userStats.recentSubmissions.length > 0 ? (
                                userStats.recentSubmissions.slice(0, 5).map((submission, index) => {
                                    const statusConfig = getStatusConfig(submission.status);
                                    const difficultyConfig = getDifficultyConfig(submission.difficulty);
                                    
                                    return (
                                        <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200">
                                            <div className="flex items-center space-x-3">
                                                <span className="text-lg">{statusConfig.icon}</span>
                                                <div>
                                                    <Link
                                                        to={`/problems/${submission.problemId}`}
                                                        className="font-medium text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
                                                    >
                                                        {submission.problemTitle}
                                                    </Link>
                                                    <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                                                        <span className={difficultyConfig.color}>
                                                            {submission.difficulty}
                                                        </span>
                                                        <span>•</span>
                                                        <span>{formatDate(submission.submittedAt)}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className={`px-2 py-1 rounded-full text-xs font-medium ${statusConfig.bg} ${statusConfig.color}`}>
                                                {submission.status}
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="text-center py-8">
                                    <div className="text-4xl mb-2">🚀</div>
                                    <p className="text-gray-500 dark:text-gray-400">
                                        No submissions yet. Start solving problems!
                                    </p>
                                    <Link
                                        to="/problems"
                                        className="inline-block mt-4 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
                                    >
                                        Browse Problems
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft border border-gray-200 dark:border-gray-700">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                        Quick Actions
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Link
                            to="/problems"
                            className="flex items-center space-x-3 p-4 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
                        >
                            <span className="text-2xl">🧩</span>
                            <div>
                                <div className="font-semibold">Solve Problems</div>
                                <div className="text-sm opacity-90">Practice coding skills</div>
                            </div>
                        </Link>
                        
                        <button className="flex items-center space-x-3 p-4 rounded-lg bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg">
                            <span className="text-2xl">🎯</span>
                            <div>
                                <div className="font-semibold">Daily Challenge</div>
                                <div className="text-sm opacity-90">Coming soon!</div>
                            </div>
                        </button>
                        
                        <button className="flex items-center space-x-3 p-4 rounded-lg bg-gradient-to-r from-purple-500 to-purple-600 text-white hover:from-purple-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg">
                            <span className="text-2xl">🏆</span>
                            <div>
                                <div className="font-semibold">Achievements</div>
                                <div className="text-sm opacity-90">View progress</div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModernDashboard;
