import React from 'react';

const Footer = () => {
    return (
        <footer style={{ padding: '60px 0', borderTop: '1px solid var(--color-nude)', marginTop: '60px' }}>
            <div className="container text-center">
                <h4 style={{ color: 'var(--color-royal-blue)', marginBottom: '1rem' }}>WorthTheSwap</h4>
                <p style={{ maxWidth: '400px', margin: '0 auto 2rem', fontSize: '0.9rem' }}>
                    Mindful spending for conscious consumers. <br />
                    Join the movement and protect your wallet.
                </p>
                <div style={{ fontSize: '0.8rem', color: '#999' }}>
                    &copy; 2026 WorthTheSwap. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
