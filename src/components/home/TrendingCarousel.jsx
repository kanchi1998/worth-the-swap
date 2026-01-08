import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { Link } from 'react-router-dom';

const TrendingCarousel = () => {
    const trendingItems = [
        {
            id: 'stanley-quencher',
            name: 'Stanley Quencher',
            altName: 'Simple Modern Trek',
            priceParams: '$45 vs $29',
            saved: '$16',
            image: '🥤'
        },
        {
            id: 'dyson-airwrap',
            name: 'Dyson Airwrap',
            altName: 'Shark FlexStyle',
            priceParams: '$600 vs $299',
            saved: '$301',
            image: '💇‍♀️'
        },
        {
            id: 'airpods-max',
            name: 'AirPods Max',
            altName: 'Sony XM5',
            priceParams: '$549 vs $398',
            saved: '$151',
            image: '🎧'
        }
    ];

    return (
        <section className="container" style={{ margin: '4rem auto' }}>
            <h2 className="text-center" style={{ marginBottom: '2rem' }}>Trending Face-Offs</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {trendingItems.map((item) => (
                    <Link to={`/product/${item.id}`} key={item.id}>
                        <Card style={{ transition: 'transform 0.2s', cursor: 'pointer' }} className="hover-scale">
                            <div style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '1rem' }}>{item.image}</div>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{item.name}</h3>
                            <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1rem' }}>vs {item.altName}</p>

                            <div style={{
                                background: 'var(--color-off-white)',
                                padding: '0.8rem',
                                borderRadius: '8px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: '1rem'
                            }}>
                                <span style={{ fontWeight: 600, color: 'var(--color-dark-coffee)' }}>{item.priceParams}</span>
                                <span style={{
                                    background: 'var(--color-savings)',
                                    color: 'white',
                                    padding: '4px 8px',
                                    borderRadius: '4px',
                                    fontSize: '0.8rem',
                                    fontWeight: 'bold'
                                }}>
                                    Save {item.saved}
                                </span>
                            </div>
                            <Button variant="secondary" style={{ width: '100%' }}>View Analysis</Button>
                        </Card>
                    </Link>
                ))}
            </div>
            <style>{`
        .hover-scale:hover {
          transform: translateY(-5px);
        }
      `}</style>
        </section>
    );
};

export default TrendingCarousel;
