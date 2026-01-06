import React from 'react';

const Button = ({ children, onClick, type = 'button', variant = 'primary', className = '' }) => {
    const baseStyles = "px-8 py-3 rounded-full font-bold transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none";

    const variants = {
        primary: "background-gradient text-white shadow-lg hover:shadow-cyan-500/50 border-none",
        secondary: "bg-transparent border border-white/20 text-white hover:bg-white/10",
        text: "bg-transparent text-white hover:text-accent-cyan padding-0"
    };

    // Inline styles for gradient since Tailwind isn't fully set up yet or we use pure CSS classes
    // The 'background-gradient' class should be defined in global CSS or inline here.
    // We'll use the 'text-gradient' class from index.css for text variant if needed.

    const getStyle = () => {
        if (variant === 'primary') return { background: 'var(--gradient-primary)', color: 'white', border: 'none' };
        if (variant === 'secondary') return { background: 'transparent', border: '1px solid rgba(255,255,255,0.3)', color: 'white' };
        return {};
    };

    return (
        <button
            type={type}
            onClick={onClick}
            className={`${baseStyles} ${className}`}
            style={getStyle()}
        >
            {children}
        </button>
    );
};

export default Button;
