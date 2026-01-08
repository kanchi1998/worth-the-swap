import React from 'react';

const ValueMatchScore = ({ score }) => {
    const getColor = (s) => {
        if (s >= 90) return '#27AE60'; // Green
        if (s >= 70) return '#F2C94C'; // Yellow
        return '#EB5757'; // Red
    };

    return (
        <div className="text-center">
            <div style={{
                fontSize: '3rem',
                fontWeight: 700,
                color: getColor(score),
                lineHeight: 1
            }}>
                {score}%
            </div>
            <div style={{
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: '#666',
                marginTop: '0.5rem'
            }}>
                Value Match
            </div>
        </div>
    );
};

export default ValueMatchScore;
