import React from 'react';

const Input = ({ className = '', ...props }) => {
    return (
        <input
            className={`font-body ${className}`}
            style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: '8px',
                border: '1px solid #ddd',
                fontSize: '1rem',
                outline: 'none',
                transition: 'border-color 0.2s',
                marginBottom: '1rem'
            }}
            {...props}
        />
    );
};

export default Input;
