import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const ConsciousChecklist = ({ onClose }) => {
    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000
        }}>
            <Card style={{ maxWidth: '500px', width: '90%', padding: '2rem' }}>
                <h2 className="text-center" style={{ marginBottom: '1rem' }}>Final Conscious Check</h2>
                <p className="text-center" style={{ marginBottom: '2rem' }}>The 48-hour timer is up. Ask yourself:</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                    <label className="flex items-center gap-md">
                        <input type="checkbox" />
                        <span>Does my current home already have a version of this?</span>
                    </label>
                    <label className="flex items-center gap-md">
                        <input type="checkbox" />
                        <span>If social media disappeared, would I still want this?</span>
                    </label>
                    <label className="flex items-center gap-md">
                        <input type="checkbox" />
                        <span>Will I use this at least 30 times?</span>
                    </label>
                    <label className="flex items-center gap-md">
                        <input type="checkbox" />
                        <span>Have I reviewed the Smart Swap?</span>
                    </label>
                </div>

                <div className="flex gap-md justify-center">
                    <Button variant="secondary" onClick={onClose}>I'm Swapping</Button>
                    <Button variant="primary" onClick={onClose}>Buy Original</Button>
                </div>
            </Card>
        </div>
    );
};

export default ConsciousChecklist;
