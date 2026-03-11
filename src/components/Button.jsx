import React from 'react';

const Button = ({ children, variant = 'primary', size = 'md', onClick, loading, ...props }) => {
  return (
    <button 
      className={`btn btn-${variant} btn-${size} ${loading ? 'loading' : ''}`}
      onClick={onClick}
      disabled={loading}
      {...props}
    >
      {loading ? '...' : children}
    </button>
  );
};

export default Button;
