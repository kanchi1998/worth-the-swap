import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import ValueMatchScore from './ValueMatchScore';

const ComparisonPanel = ({ original, alternative }) => {
    return (
        <div className="container" style={{ margin: '2rem auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '1rem', alignItems: 'center' }}>

                {/* Original */}
                <Card style={{ borderTop: '4px solid #EB5757' }}>
                    <div className="text-center">
                        <h3 style={{ marginBottom: '0.5rem' }}>The Original</h3>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                            ${original.price}
                        </div>
                        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{original.image}</div>
                        <p className="font-tech" style={{ color: '#EB5757', fontWeight: 'bold' }}>THE HYPE</p>
                    </div>
                </Card>

                {/* VS Divider */}
                <div className="text-center font-heading" style={{ fontSize: '2rem', fontWeight: 900, color: '#ddd' }}>
                    VS
                </div>

                {/* Alternative */}
                <Card style={{ borderTop: '4px solid #27AE60', background: '#FAFDFB' }}>
                    <div className="text-center">
                        <div style={{ position: 'absolute', top: '10px', right: '10px' }}>
                            <ValueMatchScore score={alternative.matchScore} />
                        </div>
                        <h3 style={{ marginBottom: '0.5rem', marginTop: '1rem' }}>The Smart Swap</h3>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#27AE60' }}>
                            ${alternative.price}
                        </div>
                        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{alternative.image}</div>
                        <p style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>{alternative.name}</p>
                        <Button variant="primary">I'm Swapping</Button>
                    </div>
                </Card>
            </div>

            <div style={{ marginTop: '2rem' }}>
                <h3 className="text-center">Why Swapping Wins</h3>
                <Card style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
                    <div>
                        <h4 style={{ color: '#27AE60' }}>${original.price - alternative.price}</h4>
                        <p>Saved</p>
                    </div>
                    <div>
                        <h4>{alternative.rating}★</h4>
                        <p>Rating</p>
                    </div>
                    <div>
                        <h4>Identical</h4>
                        <p>Build Quality</p>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default ComparisonPanel;
