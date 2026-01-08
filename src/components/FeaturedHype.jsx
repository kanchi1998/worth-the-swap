import React from 'react';

const FeaturedHype = () => {
    const items = [
        { name: 'Stanley Cup', status: 'Smart Swap Found', color: 'var(--color-muted-pink)' },
        { name: 'Dyson Airwrap', status: 'Original Wins', color: 'var(--color-nude)' },
        { name: 'Lululemon Align', status: 'Smart Swap Found', color: 'var(--color-muted-pink)' },
        { name: 'Skims Dress', status: 'Mixed Reviews', color: 'var(--color-nude)' },
    ];

    return (
        <section className="section">
            <div className="container">
                <h3 style={{ marginBottom: '2rem', fontSize: '1.5rem' }}>Trending Hype</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                    {items.map((item, idx) => (
                        <div key={idx} style={{
                            background: '#fff',
                            padding: '30px',
                            borderRadius: 'var(--radius-md)',
                            boxShadow: 'var(--shadow-subtle)',
                            border: '1px solid var(--color-nude)',
                            textAlign: 'center'
                        }}>
                            <div style={{ height: '120px', background: item.color, borderRadius: 'var(--radius-sm)', marginBottom: '1rem', opacity: 0.3 }}></div>
                            <h4 style={{ marginBottom: '0.5rem' }}>{item.name}</h4>
                            <span className="verdict-label" style={{ backgroundColor: 'var(--color-nude)', fontSize: '0.75rem' }}>
                                {item.status}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedHype;
