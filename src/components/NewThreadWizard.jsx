import React, { useState } from 'react';

const NewThreadWizard = ({ productName }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: productName || '',
        brand: '',
        price: '',
        type: '' // 'suggestion' or 'help'
    });

    const handleNext = () => setStep(step + 1);

    if (step === 1) {
        return (
            <div style={{ maxWidth: '600px', margin: '40px auto', padding: '40px', background: '#fff', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-subtle)' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Start a New Thread</h3>
                <p style={{ marginBottom: '2rem' }}>We couldn't find "<strong>{productName}</strong>". Be the first to add it.</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <label>
                        <span style={{ display: 'block', fontSize: '0.9rem', marginBottom: '5px' }}>Product Name</span>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
                        />
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                        <label>
                            <span style={{ display: 'block', fontSize: '0.9rem', marginBottom: '5px' }}>Brand</span>
                            <input
                                type="text"
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
                            />
                        </label>
                        <label>
                            <span style={{ display: 'block', fontSize: '0.9rem', marginBottom: '5px' }}>Price</span>
                            <input
                                type="text"
                                placeholder="$"
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
                            />
                        </label>
                    </div>
                    <button onClick={handleNext} style={{ marginTop: '1rem', padding: '15px', background: 'var(--color-royal-blue)', color: '#fff', borderRadius: '8px' }}>
                        Continue
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '600px', margin: '40px auto', padding: '40px', background: '#fff', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-subtle)' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>What's your take?</h3>

            <div style={{ display: 'grid', gap: '20px' }}>
                <button
                    onClick={() => alert("Suggestion Flow Opens")}
                    style={{ padding: '30px', border: '1px solid var(--color-nude)', borderRadius: '12px', textAlign: 'left', background: 'var(--color-cream)' }}
                >
                    <strong style={{ display: 'block', fontSize: '1.1rem', marginBottom: '5px' }}>I have a suggestion (Smart Swap)</strong>
                    <span style={{ fontSize: '0.9rem' }}>I know a better value alternative.</span>
                </button>

                <button
                    onClick={() => alert("Request Help Flow Opens")}
                    style={{ padding: '30px', border: '1px solid var(--color-nude)', borderRadius: '12px', textAlign: 'left', background: '#fff' }}
                >
                    <strong style={{ display: 'block', fontSize: '1.1rem', marginBottom: '5px' }}>I'm looking for a suggestion</strong>
                    <span style={{ fontSize: '0.9rem' }}>I want to know if this is worth it.</span>
                </button>
            </div>
        </div>
    );
};

export default NewThreadWizard;
