import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductHeader from '../components/product/ProductHeader';
import ComparisonPanel from '../components/product/ComparisonPanel';
import Card from '../components/ui/Card';

const MOCK_DB = {
    'stanley-quencher': {
        name: 'Stanley Quencher H2.0',
        hypeClaim: 'The viral tumbler that keeps ice frozen for 2 days. A status symbol.',
        original: { price: 45, image: '🥤' },
        alternative: {
            name: 'Simple Modern Trek',
            price: 29,
            image: '🥤',
            matchScore: 92,
            rating: 4.8
        },
        deInfluence: {
            flaw: 'Leaking Issues',
            truth: 'The original Stanley spills if you tip it over. The Simple Modern is 100% leakproof and fits in the same cup holders.'
        }
    },
    'dyson-airwrap': {
        name: 'Dyson Airwrap',
        hypeClaim: 'The only tool that curls, shapes, and hides flyaways with air.',
        original: { price: 600, image: '💇‍♀️' },
        alternative: {
            name: 'Shark FlexStyle',
            price: 299,
            image: '🦈',
            matchScore: 88,
            rating: 4.6
        },
        deInfluence: {
            flaw: 'Price & Learning Curve',
            truth: 'You are paying a $300 premium for the brand name. The Shark engine is just as powerful.'
        }
    }
};

const ProductPage = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        const data = MOCK_DB[id];
        setProduct(data);
    }, [id]);

    if (!product) {
        return (
            <div className="container text-center" style={{ padding: '4rem' }}>
                <h2>Product Not Found</h2>
                <p>Try "stanley-quencher" or "dyson-airwrap"</p>
            </div>
        );
    }

    return (
        <div className="product-page">
            <ProductHeader product={product} />

            <ComparisonPanel original={product.original} alternative={product.alternative} />

            <div className="container">
                <h3 className="text-center" style={{ margin: '2rem 0 1rem' }}>The Reality Check</h3>
                <Card style={{ background: '#FFF3CD', borderLeft: '4px solid #F2C94C', padding: '1.5rem' }}>
                    <h4 style={{ color: '#856404', marginBottom: '0.5rem' }}>Why you should reconsider: {product.deInfluence.flaw}</h4>
                    <p style={{ color: '#856404' }}>{product.deInfluence.truth}</p>
                </Card>
            </div>
        </div>
    );
};

export default ProductPage;
