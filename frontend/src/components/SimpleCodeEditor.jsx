import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const SimpleCodeEditor = ({ 
    value = '', 
    onChange, 
    language = 'python', 
    placeholder = 'Enter your code here...',
    className = '',
    disabled = false 
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [lineCount, setLineCount] = useState(1);
    const textareaRef = useRef(null);
    const { isDark } = useTheme();

    useEffect(() => {
        const lines = value.split('\n').length;
        setLineCount(lines);
    }, [value]);

    const handleChange = (e) => {
        if (onChange) {
            onChange(e.target.value);
        }
    };

    const handleKeyDown = (e) => {
        // Tab handling
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = e.target.selectionStart;
            const end = e.target.selectionEnd;
            const newValue = value.substring(0, start) + '    ' + value.substring(end);
            
            if (onChange) {
                onChange(newValue);
            }
            
            setTimeout(() => {
                e.target.selectionStart = e.target.selectionEnd = start + 4;
            }, 0);
        }

        // Auto-closing brackets and quotes
        const pairs = {
            '(': ')',
            '[': ']',
            '{': '}',
            '"': '"',
            "'": "'"
        };
        
        if (pairs[e.key]) {
            e.preventDefault();
            const start = e.target.selectionStart;
            const end = e.target.selectionEnd;
            const selectedText = value.substring(start, end);
            const newValue = value.substring(0, start) + e.key + selectedText + pairs[e.key] + value.substring(end);
            
            if (onChange) {
                onChange(newValue);
            }
            
            setTimeout(() => {
                e.target.selectionStart = e.target.selectionEnd = start + 1;
            }, 0);
        }
    };

    const getLanguageIcon = () => {
        const icons = {
            python: '🐍',
            java: '☕',
            cpp: '⚡',
            c: '🔧',
            javascript: '🟨'
        };
        return icons[language] || '📝';
    };

    const getLanguageColor = () => {
        const colors = {
            python: 'from-blue-500 to-green-500',
            java: 'from-orange-500 to-red-500',
            cpp: 'from-blue-500 to-purple-500',
            c: 'from-gray-500 to-blue-500',
            javascript: 'from-yellow-500 to-orange-500'
        };
        return colors[language] || 'from-gray-500 to-blue-500';
    };

    return (
        <div className={`relative group ${className}`}>
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2 bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 rounded-t-lg">
                <div className="flex items-center space-x-2">
                    <span className="text-lg">{getLanguageIcon()}</span>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
                        {language}
                    </span>
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${getLanguageColor()}`} />
                </div>
                <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                    <span>{value.length} chars</span>
                    <span>•</span>
                    <span>{lineCount} lines</span>
                </div>
            </div>

            {/* Editor Container */}
            <div className={`
                relative flex bg-white dark:bg-gray-900 rounded-b-lg overflow-hidden
                border border-gray-200 dark:border-gray-700
                ${isFocused ? 'ring-2 ring-blue-500 ring-opacity-50 border-blue-500' : ''}
                ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
                transition-all duration-200
            `}>
                {/* Line Numbers */}
                <div
                    className="flex-shrink-0 px-3 py-4 bg-gray-50 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 select-none overflow-hidden"
                    style={{
                        height: Math.max(256, Math.min(600, lineCount * 24 + 32)) + 'px'
                    }}
                >
                    <div className="text-xs font-mono text-gray-400 dark:text-gray-500 leading-6 overflow-auto h-full">
                        {Array.from({ length: lineCount }, (_, i) => (
                            <div key={i + 1} className="text-right">
                                {i + 1}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Code Input */}
                <div className="flex-1 relative">
                    <textarea
                        ref={textareaRef}
                        value={value}
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        placeholder={placeholder}
                        disabled={disabled}
                        style={{
                            minHeight: '256px',
                            maxHeight: '600px',
                            height: Math.max(256, Math.min(600, lineCount * 24 + 32)) + 'px'
                        }}
                        className={`
                            w-full px-4 py-4 resize-y
                            bg-transparent text-gray-900 dark:text-gray-100
                            font-mono text-sm leading-6
                            placeholder-gray-400 dark:placeholder-gray-500
                            focus:outline-none overflow-auto
                            selection:bg-blue-200 dark:selection:bg-blue-800
                            ${disabled ? 'cursor-not-allowed' : ''}
                        `}
                        spellCheck={false}
                        autoComplete="off"
                        autoCorrect="off"
                        autoCapitalize="off"
                    />
                </div>
            </div>

            {/* Status Bar */}
            <div className="flex items-center justify-between px-4 py-2 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 rounded-b-lg text-xs text-gray-500 dark:text-gray-400">
                <div className="flex items-center space-x-4">
                    <span>UTF-8</span>
                    <span>LF</span>
                    <span className="capitalize">{language}</span>
                </div>
                <div className="flex items-center space-x-4">
                    <span>Tab: 4 spaces</span>
                    <span>Ln {lineCount}</span>
                </div>
            </div>

            {/* Focus Glow Effect */}
            {isFocused && (
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl -z-10 animate-pulse" />
            )}
        </div>
    );
};

export default SimpleCodeEditor;
