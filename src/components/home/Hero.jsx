import React, { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            if (searchTerm.toLowerCase().includes('stanley')) {
                navigate('/product/stanley-quencher');
            } else {
                alert('Try searching for "Stanley" to see the demo!');
            }
        }
    };

    return (
        <section style={{
            backgroundColor: 'var(--color-secondary)', /* Desert Sand */
            color: 'var(--color-text-main)',
            padding: '6rem 2rem',
            textAlign: 'center',
            minHeight: '600px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            <h1 style={{
                fontSize: '4rem',
                marginBottom: '1.5rem',
                color: 'var(--color-text-main)',
                fontWeight: 800,
                lineHeight: 1.1,
                maxWidth: '800px'
            }}>
                Beauty Alternatives<br />Finder
            </h1>
            <p style={{
                fontSize: '1.25rem',
                marginBottom: '3rem',
                maxWidth: '600px',
                opacity: 0.9,
                fontWeight: 400,
                color: 'var(--color-text-main)'
            }}>
                Discover skincare, haircare, and other beauty products with similar ingredients and properties.
            </p>

            <form onSubmit={handleSearch} style={{
                maxWidth: '700px',
                width: '100%',
                position: 'relative',
                display: 'flex'
            }}>
                <Input
                    type="text"
                    placeholder="Enter a product to compare..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '20px 24px',
                        fontSize: '1.1rem',
                        borderRadius: '8px',
                        border: '2px solid white',
                        outline: 'none',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                        backgroundColor: 'rgba(255,255,255,0.9)'
                    }}
                />
                <Button
                    type="submit"
                    style={{
                        position: 'absolute',
                        right: '8px',
                        top: '8px',
                        bottom: '8px',
                        background: 'var(--color-action)', /* Royal Blue */
                        borderRadius: '6px',
                        padding: '0 24px'
                    }}
                >
                    <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>→</span>
                </Button>
            </form>

            <div style={{ marginTop: '2rem', display: 'flex', gap: '10px', alignItems: 'center', opacity: 0.8, color: 'var(--color-text-main)' }}>
                <input type="checkbox" id="brand" />
                <label htmlFor="brand" style={{ cursor: 'pointer' }}>Include same brand</label>
            </div>
        </section>
    );
};

export default Hero;
