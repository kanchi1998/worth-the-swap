import React from 'react';

const HowItWorks = () => {
    const steps = [
        { title: 'Search the Hype', desc: 'Find the product you are eyeing.' },
        { title: 'Review the Data', desc: 'See the community score & swaps.' },
        { title: 'Make Your Move', desc: 'Buy the original or the smart swap.' },
    ];

    return (
        <section className="section" style={{ backgroundColor: 'var(--color-nude)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px', textAlign: 'center' }}>
                    {steps.map((step, idx) => (
                        <div key={idx}>
                            <div style={{
                                width: '60px', height: '60px',
                                backgroundColor: 'var(--color-royal-blue)',
                                color: '#fff',
                                borderRadius: '50%',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '1.5rem', fontWeight: '700',
                                margin: '0 auto 1.5rem'
                            }}>
                                {idx + 1}
                            </div>
                            <h4 style={{ marginBottom: '0.5rem' }}>{step.title}</h4>
                            <p style={{ fontSize: '0.95rem' }}>{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
