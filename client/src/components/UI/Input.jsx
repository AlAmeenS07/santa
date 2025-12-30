import React from 'react';

const Input = ({ label, type = 'text', name, value, onChange, placeholder, required = false }) => {
    return (
        <div className="mb-4">
            {label && <label className="block text-santa-dark font-medium mb-1 font-christmas text-lg">{label}</label>}
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                className="w-full px-4 py-2 border border-santa-gold/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-santa-red focus:border-transparent bg-white bg-opacity-90 transition-all"
            />
        </div>
    );
};

export default Input;
