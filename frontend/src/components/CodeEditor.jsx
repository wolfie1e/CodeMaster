import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const CodeEditor = ({ 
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

        // Auto-scroll to bottom when code gets very long
        if (lines > 50 && textareaRef.current) {
            const textarea = textareaRef.current;
            // Only auto-scroll if user is near the bottom
            const isNearBottom = textarea.scrollTop + textarea.clientHeight >= textarea.scrollHeight - 50;
            if (isNearBottom) {
                setTimeout(() => {
                    textarea.scrollTop = textarea.scrollHeight;
                }, 0);
            }
        }
    }, [value]);

    const handleChange = (e) => {
        if (onChange) {
            onChange(e.target.value);
        }
    };

    const handleKeyDown = (e) => {
        // Handle tab indentation
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = e.target.selectionStart;
            const end = e.target.selectionEnd;
            const newValue = value.substring(0, start) + '    ' + value.substring(end);
            
            if (onChange) {
                onChange(newValue);
            }
            
            // Set cursor position after the inserted tab
            setTimeout(() => {
                e.target.selectionStart = e.target.selectionEnd = start + 4;
            }, 0);
        }
        
        // Handle auto-closing brackets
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
            cpp: 'from-blue-600 to-purple-600',
            c: 'from-gray-600 to-blue-600',
            javascript: 'from-yellow-400 to-orange-500'
        };
        return colors[language] || 'from-gray-500 to-gray-600';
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
                
                <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                        {lineCount} lines
                    </span>
                    <div className="flex space-x-1">
                        <div className="w-2 h-2 rounded-full bg-red-400" />
                        <div className="w-2 h-2 rounded-full bg-yellow-400" />
                        <div className="w-2 h-2 rounded-full bg-green-400" />
                    </div>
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
                    
                    {/* Simplified approach - no overlay for better performance and reliability */}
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
                    <span>{value.length} chars</span>
                    <span>Ln {lineCount}</span>
                </div>
            </div>

            {/* Focus Glow Effect */}
            {isFocused && (
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl -z-10 animate-pulse-soft" />
            )}
        </div>
    );
};

// Improved syntax highlighting function without dangerouslySetInnerHTML
const highlightSyntax = (line, language) => {
    if (!line.trim()) return <span>{line || ' '}</span>;

    const keywords = {
        python: ['def', 'class', 'if', 'else', 'elif', 'for', 'while', 'import', 'from', 'return', 'try', 'except', 'with', 'as', 'pass', 'break', 'continue', 'and', 'or', 'not', 'in', 'is', 'None', 'True', 'False'],
        java: ['public', 'private', 'protected', 'static', 'final', 'class', 'interface', 'extends', 'implements', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'return', 'try', 'catch', 'finally', 'throw', 'throws', 'new', 'this', 'super', 'null', 'true', 'false'],
        cpp: ['#include', 'using', 'namespace', 'std', 'class', 'struct', 'public', 'private', 'protected', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'return', 'try', 'catch', 'throw', 'new', 'delete', 'true', 'false', 'nullptr'],
        c: ['#include', '#define', 'int', 'char', 'float', 'double', 'void', 'struct', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'return']
    };

    const langKeywords = keywords[language] || [];

    // Simple tokenization approach
    const tokens = [];
    let currentPos = 0;

    // Check for comments first (they take precedence)
    const commentRegex = language === 'python' ? /#.*$/ : /\/\/.*$/;
    const commentMatch = line.match(commentRegex);

    if (commentMatch) {
        const commentStart = commentMatch.index;
        // Add text before comment
        if (commentStart > 0) {
            tokens.push(...tokenizeLine(line.substring(0, commentStart), langKeywords));
        }
        // Add comment
        tokens.push({
            text: commentMatch[0],
            type: 'comment',
            className: 'text-gray-500 dark:text-gray-400 italic'
        });
        currentPos = commentStart + commentMatch[0].length;
    } else {
        tokens.push(...tokenizeLine(line, langKeywords));
    }

    // Convert tokens to JSX
    return (
        <span>
            {tokens.map((token, index) => (
                <span key={index} className={token.className || ''}>
                    {token.text}
                </span>
            ))}
        </span>
    );
};

// Helper function to tokenize a line
const tokenizeLine = (text, keywords) => {
    const tokens = [];
    const words = text.split(/(\s+|[^\w#])/);

    words.forEach(word => {
        if (!word) return;

    });

    return tokens;
};

export default CodeEditor;
