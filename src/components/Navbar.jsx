import React from 'react';

const Navbar = () => {
  return (
    <nav style={{ padding: '20px 0', backgroundColor: 'var(--color-cream)' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: '700', fontFamily: 'var(--font-heading)', color: 'var(--color-royal-blue)' }}>
          WorthTheSwap
        </div>
        <div style={{ display: 'flex', gap: '2rem', fontSize: '0.95rem' }}>
          <a href="#" style={{ textDecoration: 'none', color: 'var(--color-coffee)' }}>Missions</a>
          <a href="#" style={{ textDecoration: 'none', color: 'var(--color-coffee)' }}>Community</a>
          <a href="#" style={{ textDecoration: 'none', color: 'var(--color-coffee)' }}>About</a>
        </div>
        <div>
          <button style={{
            backgroundColor: 'transparent',
            border: '1px solid var(--color-coffee)',
            padding: '8px 24px',
            borderRadius: 'var(--radius-full)',
            color: 'var(--color-coffee)'
          }}>
            Login
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
