import React from 'react';

const Form = ({ title, onSubmit, children }) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit();
    };

    return (
        <form className="form-container" onSubmit={handleSubmit}>
            {title && <h2 className="form-title">{title}</h2>}
            <div className="form-fields">
                {children}
            </div>
        </form>
    );
};

export default Form;
