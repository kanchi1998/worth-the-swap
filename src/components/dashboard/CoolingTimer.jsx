import React, { useState, useEffect } from 'react';
import Card from '../ui/Card';

const CoolingTimer = ({ itemName, initialSeconds = 172800 }) => { // 48 hours
    const [timeLeft, setTimeLeft] = useState(initialSeconds);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (seconds) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return `${h}h ${m}m ${s}s`;
    };

    return (
        <Card style={{ marginBottom: '1rem', borderLeft: '4px solid var(--color-royal-blue)' }}>
            <div className="flex justify-center items-center gap-md">
                <div>
                    <h4 style={{ marginBottom: '0.2rem' }}>{itemName}</h4>
                    <p style={{ fontSize: '0.8rem', color: '#666' }}>Cooling Off...</p>
                </div>
                <div style={{
                    fontSize: '1.5rem',
                    fontFamily: 'var(--font-tech)',
                    fontWeight: 'bold',
                    color: 'var(--color-royal-blue)'
                }}>
                    {formatTime(timeLeft)}
                </div>
            </div>
        </Card>
    );
};

export default CoolingTimer;
