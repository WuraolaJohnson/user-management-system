import React from 'react';

const Checkbox = ({ label, checked, onChange, ...props }) => {
    return (
        <label className="checkbox-container">
            <input
                type="checkbox"
                checked={checked}
                onChange={onChange}
                {...props}
            />
            <span className="checkbox-label">{label}</span>
        </label>
    );
};

export default Checkbox;
