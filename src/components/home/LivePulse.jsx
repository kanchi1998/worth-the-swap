import React, { useEffect, useState } from 'react';
import Card from '../ui/Card';

const LivePulse = () => {
    const [savings, setSavings] = useState(142402);

    useEffect(() => {
        const interval = setInterval(() => {
            setSavings(prev => prev + Math.floor(Math.random() * 50));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="container" style={{ margin: '2rem auto' }}>
            <Card className="flex items-center justify-center font-tech" style={{
                background: 'var(--color-royal-blue)',
                color: 'white',
                padding: '1.5rem'
            }}>
                <div className="text-center">
                    <p style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '0.5rem' }}>COMMUNITY IMPACT THIS WEEK</p>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>
                        ${savings.toLocaleString()}
                    </div>
                    <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>AVOIDED IN IMPULSE SPENDING</p>
                </div>
            </Card>
        </section>
    );
};

export default LivePulse;
