import React from 'react';
import Card from '../ui/Card';

const ProductHeader = ({ product }) => {
    if (!product) return null;
    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <div className="flex items-center gap-md" style={{ marginBottom: '1rem' }}>
                <h1 style={{ color: 'var(--color-dark-coffee)' }}>{product.name}</h1>
                <span style={{
                    background: '#FFEBEE',
                    color: '#C62828',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontWeight: 'bold',
                    fontSize: '0.8rem'
                }}>
                    VIRAL HYPE
                </span>
            </div>

            <Card style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '0.5rem' }}>The Hype Claim</h3>
                <p style={{ fontStyle: 'italic', color: '#555', fontSize: '1.1rem' }}>
                    "{product.hypeClaim}"
                </p>
            </Card>
        </div>
    );
};

export default ProductHeader;
