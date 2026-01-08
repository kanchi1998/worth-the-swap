import React from 'react';
import Card from '../components/ui/Card';

const About = () => {
    return (
        <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', maxWidth: '800px' }}>
            <h1 className="text-center" style={{ marginBottom: '2rem', fontSize: '2.5rem' }}>Our Mission</h1>

            <Card style={{ marginBottom: '3rem', borderLeft: '4px solid var(--color-primary)' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>Find the Value, Not the Vibe.</h2>
                <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
                    At <strong>WorthTheSwap</strong>, we cut through the noise of viral marketing to give you the truth. Our mission is to empower <strong>conscious consumers</strong> by facilitating <strong>mindful spending</strong>—we give you the final check before your wallet opens.
                </p>
                <p style={{ fontSize: '1.1rem' }}>
                    We help you answer one simple question: <strong>Is the hype worth your money?</strong> We find the best alternative when it's not, and confirm the long-term investment when it is.
                </p>
            </Card>

            <div style={{ display: 'grid', gap: '2rem' }}>
                <section>
                    <h3>Why We Exist</h3>
                    <p style={{ color: '#666' }}>
                        Social media algorithms are designed to make you spend. We are designed to make you think.
                        Behavioral science shows that waiting just 48 hours is often enough to shift decision-making from the emotional limbic system to the logical prefrontal cortex.
                    </p>
                </section>

                <section>
                    <h3>How It Works</h3>
                    <ul style={{ listStyle: 'none', paddingLeft: 0, marginTop: '1rem' }}>
                        <li style={{ marginBottom: '1rem', display: 'flex', gap: '10px' }}>
                            <span style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>01.</span>
                            <span><strong>Search the Hype:</strong> Find the viral product you are craving.</span>
                        </li>
                        <li style={{ marginBottom: '1rem', display: 'flex', gap: '10px' }}>
                            <span style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>02.</span>
                            <span><strong>Review the Data:</strong> See the community-vetted "Smart Swap" and value score.</span>
                        </li>
                        <li style={{ marginBottom: '1rem', display: 'flex', gap: '10px' }}>
                            <span style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>03.</span>
                            <span><strong>Cool Off:</strong> Use our 48-hour timers to let the dopamine settle.</span>
                        </li>
                    </ul>
                </section>
            </div>
        </div>
    );
};

export default About;
