import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle = ({ className = '', size = 'md' }) => {
    const { theme, toggleTheme, isAnimating } = useTheme();

    const sizeClasses = {
        sm: 'w-10 h-6',
        md: 'w-12 h-7',
        lg: 'w-14 h-8'
    };

    const iconSizes = {
        sm: 'w-3 h-3',
        md: 'w-4 h-4',
        lg: 'w-5 h-5'
    };

    return (
        <button
            onClick={toggleTheme}
            disabled={isAnimating}
            className={`
                relative inline-flex items-center justify-center
                ${sizeClasses[size]}
                bg-gray-200 dark:bg-gray-700
                rounded-full
                transition-all duration-300 ease-in-out
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                hover:bg-gray-300 dark:hover:bg-gray-600
                disabled:opacity-50 disabled:cursor-not-allowed
                ${className}
            `}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
            {/* Track */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 opacity-0 dark:opacity-100 transition-opacity duration-300" />
            
            {/* Slider */}
            <div
                className={`
                    absolute top-0.5 left-0.5
                    ${iconSizes[size]}
                    bg-white dark:bg-gray-800
                    rounded-full
                    shadow-md
                    transform transition-transform duration-300 ease-in-out
                    flex items-center justify-center
                    ${theme === 'dark' ? 'translate-x-full' : 'translate-x-0'}
                `}
            >
                {/* Sun Icon */}
                <svg
                    className={`
                        ${iconSizes[size]}
                        text-yellow-500
                        transition-all duration-300
                        ${theme === 'dark' ? 'opacity-0 rotate-180 scale-0' : 'opacity-100 rotate-0 scale-100'}
                    `}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                >
                    <path
                        fillRule="evenodd"
                        d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                        clipRule="evenodd"
                    />
                </svg>

                {/* Moon Icon */}
                <svg
                    className={`
                        absolute
                        ${iconSizes[size]}
                        text-blue-400
                        transition-all duration-300
                        ${theme === 'dark' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-180 scale-0'}
                    `}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                >
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
            </div>

            {/* Animated Background Glow */}
            <div
                className={`
                    absolute inset-0 rounded-full
                    bg-gradient-to-r from-yellow-400 to-orange-500
                    opacity-0 dark:opacity-0
                    transition-opacity duration-300
                    blur-sm
                    ${theme === 'light' && isAnimating ? 'opacity-30' : ''}
                `}
            />
            <div
                className={`
                    absolute inset-0 rounded-full
                    bg-gradient-to-r from-blue-400 to-purple-500
                    opacity-0
                    transition-opacity duration-300
                    blur-sm
                    ${theme === 'dark' && isAnimating ? 'opacity-30' : ''}
                `}
            />
        </button>
    );
};

export default ThemeToggle;
