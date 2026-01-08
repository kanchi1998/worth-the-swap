import React, { useState } from 'react';

const Hero = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    const handleChange = (e) => {
        const val = e.target.value;
        setQuery(val);
        onSearch(val);
    };

    return (
        <section className="section" style={{ padding: '100px 0 60px' }}>
            <div className="container text-center">
                <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
                    Worth the Swap?
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--color-coffee-light)', marginBottom: '3rem', maxWidth: '600px', marginInline: 'auto' }}>
                    The final check before you spend. Find the value, not just the vibe.
                </p>

                <div style={{ position: 'relative', maxWidth: '700px', margin: '0 auto' }}>
                    <input
                        type="text"
                        placeholder="Search a product (e.g. Dyson Airwrap)..."
                        value={query}
                        onChange={handleChange}
                        style={{
                            width: '100%',
                            padding: '20px 30px',
                            fontSize: '1.1rem',
                            borderRadius: 'var(--radius-full)',
                            border: '1px solid var(--color-nude)',
                            boxShadow: 'var(--shadow-subtle)',
                            outline: 'none',
                            backgroundColor: '#fff'
                        }}
                    />
                    <button style={{
                        position: 'absolute',
                        right: '8px',
                        top: '8px',
                        bottom: '8px',
                        backgroundColor: 'var(--color-royal-blue)',
                        color: '#fff',
                        padding: '0 32px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '1rem',
                        fontWeight: '600'
                    }}>
                        Check
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
