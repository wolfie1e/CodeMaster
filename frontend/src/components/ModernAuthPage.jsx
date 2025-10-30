import React, { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { setAuthToken } from '../services/api';
import { toast } from 'react-toastify';
import LoadingSpinner from './LoadingSpinner';
import { useTheme } from '../contexts/ThemeContext';
import AuthInputField from './AuthInputField';

const ModernAuthPage = ({ mode = 'login', setIsLoggedIn }) => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const { isDark } = useTheme();

    const isLogin = mode === 'login';

    const handleChange = useCallback((e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }, []);

    const validateForm = () => {
        if (isLogin) {
            // For login, we need email (username field is used as email)
            if (!formData.username.trim()) {
                toast.error('Email is required');
                return false;
            }
        } else {
            // For registration, we need both username and email
            if (!formData.username.trim()) {
                toast.error('Username is required');
                return false;
            }
            if (!formData.email.trim()) {
                toast.error('Email is required');
                return false;
            }
        }

        if (!formData.password) {
            toast.error('Password is required');
            return false;
        }

        if (!isLogin && formData.password !== formData.confirmPassword) {
            toast.error('Passwords do not match');
            return false;
        }

        if (!isLogin && formData.password.length < 6) {
            toast.error('Password must be at least 6 characters long');
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) return;

        setLoading(true);

        try {
            const endpoint = isLogin ? '/auth/login' : '/auth/register';
            const payload = isLogin
                ? { email: formData.username, password: formData.password }  // Backend expects email for login
                : { username: formData.username, email: formData.email, password: formData.password };

            const response = await api.post(endpoint, payload);
            
            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
                setAuthToken(response.data.token);
                setIsLoggedIn(true);
                toast.success(isLogin ? 'Login successful!' : 'Registration successful!');
                navigate('/dashboard');
            }
        } catch (error) {
            console.error('Auth error:', error);
            const message = error.response?.data?.message || 
                           (isLogin ? 'Login failed. Please check your credentials.' : 'Registration failed. Please try again.');
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    const togglePassword = useCallback(() => {
        setShowPassword(!showPassword);
    }, [showPassword]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-6">
            <div className="w-full max-w-md">
                {/* Logo/Brand */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-4">
                        <span className="text-2xl text-white">💻</span>
                    </div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        CodeMaster
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                        {isLogin ? 'Welcome back! Sign in to continue.' : 'Join the coding community today.'}
                    </p>
                </div>

                {/* Auth Form */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8">
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                            {isLogin ? 'Sign In' : 'Create Account'}
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400">
                            {isLogin 
                                ? 'Enter your credentials to access your account' 
                                : 'Fill in your details to get started'
                            }
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <AuthInputField
                            name="username"
                            type={isLogin ? "email" : "text"}
                            placeholder={isLogin ? "Email address" : "Username"}
                            icon={isLogin ? "📧" : "👤"}
                            value={formData.username}
                            onChange={handleChange}
                            disabled={loading}
                        />

                        {!isLogin && (
                            <AuthInputField
                                name="email"
                                type="email"
                                placeholder="Email address"
                                icon="📧"
                                value={formData.email}
                                onChange={handleChange}
                                disabled={loading}
                            />
                        )}

                        <AuthInputField
                            name="password"
                            type="password"
                            placeholder="Password"
                            icon="🔒"
                            value={formData.password}
                            onChange={handleChange}
                            disabled={loading}
                            showPassword={showPassword}
                            onTogglePassword={togglePassword}
                        />

                        {!isLogin && (
                            <AuthInputField
                                name="confirmPassword"
                                type="password"
                                placeholder="Confirm password"
                                icon="🔒"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                disabled={loading}
                                showPassword={showPassword}
                                onTogglePassword={togglePassword}
                            />
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                                loading
                                    ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                                    : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 shadow-md hover:shadow-lg'
                            }`}
                        >
                            {loading ? (
                                <div className="flex items-center justify-center space-x-2">
                                    <LoadingSpinner size="xs" variant="white" />
                                    <span>{isLogin ? 'Signing In...' : 'Creating Account...'}</span>
                                </div>
                            ) : (
                                isLogin ? 'Sign In' : 'Create Account'
                            )}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="my-6 flex items-center">
                        <div className="flex-1 border-t border-gray-300 dark:border-gray-600"></div>
                        <span className="px-4 text-sm text-gray-500 dark:text-gray-400">or</span>
                        <div className="flex-1 border-t border-gray-300 dark:border-gray-600"></div>
                    </div>

                    {/* Social Login (Placeholder) */}
                    <div className="space-y-3">
                        <button
                            type="button"
                            className="w-full flex items-center justify-center space-x-2 py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors duration-200"
                            disabled
                        >
                            <span>🔗</span>
                            <span>Continue with GitHub (Coming Soon)</span>
                        </button>
                        
                        <button
                            type="button"
                            className="w-full flex items-center justify-center space-x-2 py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors duration-200"
                            disabled
                        >
                            <span>🌐</span>
                            <span>Continue with Google (Coming Soon)</span>
                        </button>
                    </div>

                    {/* Switch Mode */}
                    <div className="mt-6 text-center">
                        <p className="text-gray-600 dark:text-gray-400">
                            {isLogin ? "Don't have an account?" : "Already have an account?"}
                            <Link
                                to={isLogin ? '/register' : '/login'}
                                className="ml-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors duration-200"
                            >
                                {isLogin ? 'Sign up' : 'Sign in'}
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
                    <p>
                        By {isLogin ? 'signing in' : 'creating an account'}, you agree to our{' '}
                        <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">
                            Terms of Service
                        </a>{' '}
                        and{' '}
                        <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">
                            Privacy Policy
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ModernAuthPage;
