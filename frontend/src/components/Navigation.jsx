import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import ThemeToggle from './ThemeToggle';

const Navigation = ({ isLoggedIn, onLogout }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();
    const { theme } = useTheme();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        // Close mobile menu when route changes
        setIsMobileMenuOpen(false);
    }, [location]);

    const navItems = [
        { path: '/problems', label: 'Problems', icon: '🧩' },
        ...(isLoggedIn ? [{ path: '/dashboard', label: 'Dashboard', icon: '📊' }] : [])
    ];

    const isActivePath = (path) => {
        if (path === '/problems' && (location.pathname === '/' || location.pathname === '/problems')) {
            return true;
        }
        return location.pathname === path;
    };

    return (
        <>
            <nav className={`
                fixed top-0 left-0 right-0 z-50
                transition-all duration-300 ease-in-out
                ${isScrolled 
                    ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200/20 dark:border-gray-700/20 shadow-lg' 
                    : 'bg-transparent'
                }
            `}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link 
                            to="/" 
                            className="flex items-center space-x-2 group"
                        >
                            <div className="relative">
                                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm transform group-hover:scale-110 transition-transform duration-200">
                                    CM
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-200" />
                            </div>
                            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                CodeMaster
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center space-x-8">
                            {navItems.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`
                                        relative px-3 py-2 rounded-lg text-sm font-medium
                                        transition-all duration-200 ease-in-out
                                        flex items-center space-x-2
                                        ${isActivePath(item.path)
                                            ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                                            : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800/50'
                                        }
                                    `}
                                >
                                    <span className="text-base">{item.icon}</span>
                                    <span>{item.label}</span>
                                    {isActivePath(item.path) && (
                                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-600 dark:bg-blue-400 rounded-full" />
                                    )}
                                </Link>
                            ))}
                        </div>

                        {/* Right Side Actions */}
                        <div className="hidden md:flex items-center space-x-4">
                            <ThemeToggle size="sm" />
                            
                            {!isLoggedIn ? (
                                <div className="flex items-center space-x-3">
                                    <Link
                                        to="/login"
                                        className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        to="/register"
                                        className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium rounded-lg hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
                                    >
                                        Sign Up
                                    </Link>
                                </div>
                            ) : (
                                <button
                                    onClick={onLogout}
                                    className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-lg transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
                                >
                                    Logout
                                </button>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center space-x-3">
                            <ThemeToggle size="sm" />
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
                                aria-label="Toggle mobile menu"
                            >
                                <div className="w-6 h-6 flex flex-col justify-center items-center">
                                    <span className={`block w-5 h-0.5 bg-current transform transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'}`} />
                                    <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
                                    <span className={`block w-5 h-0.5 bg-current transform transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'}`} />
                                </div>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div className={`
                    md:hidden
                    transition-all duration-300 ease-in-out
                    ${isMobileMenuOpen 
                        ? 'max-h-96 opacity-100' 
                        : 'max-h-0 opacity-0'
                    }
                    overflow-hidden
                    bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg
                    border-t border-gray-200/20 dark:border-gray-700/20
                `}>
                    <div className="px-4 py-4 space-y-3">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`
                                    block px-4 py-3 rounded-lg text-base font-medium
                                    transition-all duration-200 ease-in-out
                                    flex items-center space-x-3
                                    ${isActivePath(item.path)
                                        ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                                        : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800/50'
                                    }
                                `}
                            >
                                <span className="text-lg">{item.icon}</span>
                                <span>{item.label}</span>
                            </Link>
                        ))}
                        
                        <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                            {!isLoggedIn ? (
                                <div className="space-y-3">
                                    <Link
                                        to="/login"
                                        className="block px-4 py-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800/50 rounded-lg transition-all duration-200"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        to="/register"
                                        className="block px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-base font-medium rounded-lg text-center hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-md"
                                    >
                                        Sign Up
                                    </Link>
                                </div>
                            ) : (
                                <button
                                    onClick={onLogout}
                                    className="w-full px-4 py-3 bg-red-500 hover:bg-red-600 text-white text-base font-medium rounded-lg transition-all duration-200 shadow-md"
                                >
                                    Logout
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Spacer to prevent content from hiding behind fixed nav */}
            <div className="h-16" />
        </>
    );
};

export default Navigation;
