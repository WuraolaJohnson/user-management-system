import React from 'react';

const Card = ({ title, children, footer }) => {
    return (
        <div className="card">
            {title && <h2 className="card-title" style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>{title}</h2>}
            <div className="card-content">
                {children}
            </div>
            {footer && <div className="card-footer" style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>{footer}</div>}
        </div>
    );
};

export default Card;
