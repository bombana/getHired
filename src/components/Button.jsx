import React from 'react';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    disabled = false,
    type = 'button',
    onClick,
    ...props
}) => {
    const baseStyles = "font-medium rounded-lg transition-all duration-200 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-primary-green text-white hover:bg-blue-800 focus:ring-primary-green shadow-sm hover:shadow",
        secondary: "bg-white text-primary-navy border border-gray-200 hover:bg-gray-50 hover:border-gray-300 focus:ring-gray-200",
        outline: "bg-transparent border border-primary-green text-primary-green hover:bg-emerald-50 focus:ring-primary-green",
        danger: "bg-red-50 text-red-600 hover:bg-red-100 border border-transparent focus:ring-red-500",
        ghost: "bg-transparent text-secondary-text hover:bg-gray-100 hover:text-primary-text"
    };

    const sizes = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-4 py-2 text-sm",
        lg: "px-6 py-3 text-base"
    };

    return (
        <button
            type={type}
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            disabled={disabled}
            onClick={onClick}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
