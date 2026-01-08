import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedHype from './components/FeaturedHype';
import HowItWorks from './components/HowItWorks';
import LivePulse from './components/LivePulse';
import NewThreadWizard from './components/NewThreadWizard';
import Footer from './components/Footer';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showWizard, setShowWizard] = useState(false);
  const [foundItem, setFoundItem] = useState(null);

  // Mock Data
  const existingItems = ['dyson', 'stanley', 'lululemon'];

  const handleSearch = (query) => {
    setSearchQuery(query);
    setShowWizard(false);
    setFoundItem(null);

    if (query.length > 2) {
      const match = existingItems.find(item => item.includes(query.toLowerCase()));
      if (match) {
        setFoundItem(match);
      } else {
        // Not found case
      }
    }
  };

  return (
    <div>
      <Navbar />
      <Hero onSearch={handleSearch} />

      <div className="container" style={{ minHeight: '400px' }}>
        {/* Scenario A: Found */}
        {foundItem && (
          <div style={{
            background: 'var(--color-cream)',
            border: '1px solid var(--color-royal-blue)',
            padding: '20px',
            borderRadius: '12px',
            marginBottom: '40px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <div>
              <strong>Found: {foundItem.toUpperCase()} thread</strong>
              <p style={{ fontSize: '0.9rem' }}>See what the community says.</p>
            </div>
            <button style={{ background: 'var(--color-royal-blue)', color: '#fff', padding: '10px 20px', borderRadius: '99px' }}>
              View Thread
            </button>
          </div>
        )}

        {/* Scenario B: Not Found Logic */}
        {!foundItem && searchQuery.length > 2 && !showWizard && (
          <div className="text-center" style={{ marginBottom: '40px' }}>
            <p style={{ marginBottom: '1rem' }}>We don't have a thread for "{searchQuery}" yet.</p>
            <button
              onClick={() => setShowWizard(true)}
              style={{ background: 'var(--color-muted-pink)', color: '#fff', padding: '12px 24px', borderRadius: '99px' }}
            >
              Start the Alternative Thread
            </button>
          </div>
        )}

        {/* Wizard View */}
        {showWizard && <NewThreadWizard productName={searchQuery} />}

        {/* Default View */}
        {!searchQuery && !showWizard && (
          <>
            <FeaturedHype />
            <LivePulse />
            <HowItWorks />
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default App;
