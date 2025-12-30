import React from 'react';

const Button = ({ children, onClick, type = 'button', variant = 'primary', className = '' }) => {
    const baseStyles = 'px-6 py-2 rounded-full font-bold transition-transform transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2';
    const variants = {
        primary: 'bg-santa-red text-white hover:bg-red-700 focus:ring-santa-red shadow-lg',
        secondary: 'bg-santa-green text-white hover:bg-green-800 focus:ring-santa-green shadow-lg',
        outline: 'border-2 border-santa-red text-santa-red hover:bg-santa-red hover:text-white',
        gold: 'bg-santa-gold text-santa-dark hover:bg-yellow-500 focus:ring-santa-gold shadow-lg'
    };

    return (
        <button
            type={type}
            onClick={onClick}
            className={`${baseStyles} ${variants[variant]} ${className}`}
        >
            {children}
        </button>
    );
};

export default Button;
