import React, { memo } from 'react';

const AuthInputField = memo(({ 
    name, 
    type, 
    placeholder, 
    icon, 
    value, 
    onChange, 
    required = true, 
    disabled = false, 
    showPassword = false, 
    onTogglePassword 
}) => {
    return (
        <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-400 text-lg">{icon}</span>
            </div>
            <input
                type={type === 'password' && showPassword ? 'text' : type}
                name={name}
                value={value || ''}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                disabled={disabled}
                autoComplete={type === 'password' ? 'current-password' : 'off'}
            />
            {type === 'password' && onTogglePassword && (
                <button
                    type="button"
                    onClick={onTogglePassword}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-200"
                >
                    {showPassword ? '🙈' : '👁️'}
                </button>
            )}
        </div>
    );
});

AuthInputField.displayName = 'AuthInputField';

export default AuthInputField;
