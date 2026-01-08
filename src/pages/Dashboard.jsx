import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import CoolingTimer from '../components/dashboard/CoolingTimer';
import ConsciousChecklist from '../components/dashboard/ConsciousChecklist';

const Dashboard = () => {
    const [showChecklist, setShowChecklist] = useState(false);

    return (
        <div className="container" style={{ paddingTop: '2rem' }}>
            <header style={{ marginBottom: '2rem' }}>
                <h2>Welcome back, Mindful Shopper.</h2>
                <p style={{ color: '#666' }}>You are currently in a <strong>48-hour cooling period</strong> for 2 items.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>

                {/* Left Sidebar */}
                <aside>
                    <Card style={{ marginBottom: '2rem' }}>
                        <h3 style={{ marginBottom: '1rem' }}>Trophy Room</h3>
                        <div className="text-center" style={{ padding: '1rem 0' }}>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--color-savings)' }}>$1,240</div>
                            <p style={{ fontSize: '0.9rem' }}>Saved this year</p>
                        </div>
                    </Card>

                    <Card>
                        <h3 style={{ marginBottom: '1rem' }}>Temptation List</h3>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li style={{ padding: '10px 0', borderBottom: '1px solid #eee' }}>
                                <span style={{ fontWeight: 600 }}>Dyson Airwrap</span>
                                <br />
                                <span style={{ fontSize: '0.8rem', color: '#888' }}>Added 3 days ago</span>
                            </li>
                            <li style={{ padding: '10px 0' }}>
                                <span style={{ fontWeight: 600 }}>KitchenAid Mixer</span>
                                <br />
                                <span style={{ fontSize: '0.8rem', color: '#888' }}>Added 1 day ago</span>
                            </li>
                        </ul>
                    </Card>
                </aside>

                {/* Main Content */}
                <main>
                    <h3 style={{ marginBottom: '1rem' }}>Active Cooling-Off Timers</h3>

                    <CoolingTimer itemName="KitchenAid Stand Mixer" initialSeconds={95000} />
                    <CoolingTimer itemName="Lululemon Belt Bag" initialSeconds={3600} />

                    <div style={{ marginTop: '2rem' }}>
                        <p className="text-center" style={{ marginBottom: '1rem' }}>Timer finished? Take the final step.</p>
                        <div className="text-center">
                            <Button onClick={() => setShowChecklist(true)}>Open Conscious Checklist</Button>
                        </div>
                    </div>
                </main>
            </div>

            {showChecklist && <ConsciousChecklist onClose={() => setShowChecklist(false)} />}
        </div>
    );
};

export default Dashboard;
