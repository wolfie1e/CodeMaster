import React from 'react';

const LoadingSpinner = ({ 
    size = 'md', 
    variant = 'primary', 
    text = '', 
    className = '',
    fullScreen = false 
}) => {
    const sizeClasses = {
        xs: 'w-4 h-4',
        sm: 'w-6 h-6',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
        xl: 'w-16 h-16'
    };

    const variantClasses = {
        primary: 'text-blue-600',
        secondary: 'text-green-600',
        accent: 'text-yellow-600',
        white: 'text-white',
        gray: 'text-gray-600'
    };

    const textSizes = {
        xs: 'text-xs',
        sm: 'text-sm',
        md: 'text-base',
        lg: 'text-lg',
        xl: 'text-xl'
    };

    const SpinnerComponent = () => (
        <div className={`flex flex-col items-center justify-center space-y-3 ${className}`}>
            {/* Animated Spinner */}
            <div className="relative">
                {/* Outer Ring */}
                <div className={`
                    ${sizeClasses[size]} 
                    border-4 border-gray-200 dark:border-gray-700 
                    rounded-full animate-spin
                `}>
                    <div className={`
                        absolute inset-0 
                        border-4 border-transparent 
                        ${variantClasses[variant]} 
                        border-t-current 
                        rounded-full 
                        animate-spin
                    `} />
                </div>
                
                {/* Inner Pulse */}
                <div className={`
                    absolute inset-2 
                    ${variantClasses[variant]} 
                    bg-current 
                    rounded-full 
                    opacity-20 
                    animate-pulse-soft
                `} />
            </div>

            {/* Loading Text */}
            {text && (
                <div className={`
                    ${textSizes[size]} 
                    ${variantClasses[variant]} 
                    font-medium 
                    animate-pulse-soft
                `}>
                    {text}
                </div>
            )}
        </div>
    );

    if (fullScreen) {
        return (
            <div className="fixed inset-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm z-50 flex items-center justify-center">
                <SpinnerComponent />
            </div>
        );
    }

    return <SpinnerComponent />;
};

// Skeleton Loading Component
export const SkeletonLoader = ({ 
    lines = 3, 
    className = '',
    animated = true 
}) => {
    return (
        <div className={`space-y-3 ${className}`}>
            {Array.from({ length: lines }, (_, i) => (
                <div
                    key={i}
                    className={`
                        h-4 bg-gray-200 dark:bg-gray-700 rounded
                        ${animated ? 'animate-pulse' : ''}
                        ${i === lines - 1 ? 'w-3/4' : 'w-full'}
                    `}
                />
            ))}
        </div>
    );
};

// Code Block Skeleton
export const CodeSkeleton = ({ className = '' }) => {
    return (
        <div className={`bg-gray-100 dark:bg-gray-800 rounded-lg p-4 ${className}`}>
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gray-300 dark:bg-gray-600 rounded animate-pulse" />
                    <div className="w-16 h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse" />
                </div>
                <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-red-400 rounded-full" />
                    <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                    <div className="w-2 h-2 bg-green-400 rounded-full" />
                </div>
            </div>
            <div className="space-y-2">
                {Array.from({ length: 8 }, (_, i) => (
                    <div
                        key={i}
                        className={`
                            h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse
                            ${i % 3 === 0 ? 'w-3/4' : i % 3 === 1 ? 'w-full' : 'w-1/2'}
                        `}
                    />
                ))}
            </div>
        </div>
    );
};

// Card Skeleton
export const CardSkeleton = ({ className = '' }) => {
    return (
        <div className={`bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 ${className}`}>
            <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gray-300 dark:bg-gray-600 rounded-full animate-pulse" />
                <div className="space-y-2 flex-1">
                    <div className="w-1/2 h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse" />
                    <div className="w-1/4 h-3 bg-gray-300 dark:bg-gray-600 rounded animate-pulse" />
                </div>
            </div>
            <div className="space-y-3">
                <div className="w-full h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse" />
                <div className="w-5/6 h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse" />
                <div className="w-3/4 h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse" />
            </div>
        </div>
    );
};

// Dots Loading Animation
export const DotsLoader = ({ 
    size = 'md', 
    variant = 'primary', 
    className = '' 
}) => {
    const dotSizes = {
        sm: 'w-2 h-2',
        md: 'w-3 h-3',
        lg: 'w-4 h-4'
    };

    const variantClasses = {
        primary: 'bg-blue-600',
        secondary: 'bg-green-600',
        accent: 'bg-yellow-600',
        white: 'bg-white',
        gray: 'bg-gray-600'
    };

    return (
        <div className={`flex items-center space-x-1 ${className}`}>
            {[0, 1, 2].map((i) => (
                <div
                    key={i}
                    className={`
                        ${dotSizes[size]} 
                        ${variantClasses[variant]} 
                        rounded-full 
                        animate-bounce
                    `}
                    style={{
                        animationDelay: `${i * 0.1}s`,
                        animationDuration: '0.6s'
                    }}
                />
            ))}
        </div>
    );
};

// Progress Bar Loading
export const ProgressLoader = ({ 
    progress = 0, 
    variant = 'primary', 
    className = '',
    showPercentage = true,
    animated = true 
}) => {
    const variantClasses = {
        primary: 'bg-blue-600',
        secondary: 'bg-green-600',
        accent: 'bg-yellow-600',
        error: 'bg-red-600'
    };

    return (
        <div className={`w-full ${className}`}>
            <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Loading...
                </span>
                {showPercentage && (
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                        {Math.round(progress)}%
                    </span>
                )}
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                    className={`
                        h-2 rounded-full transition-all duration-300 ease-out
                        ${variantClasses[variant]}
                        ${animated ? 'animate-pulse' : ''}
                    `}
                    style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
                />
            </div>
        </div>
    );
};

export default LoadingSpinner;
