import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import logo from '../assets/logo.jpg';

const Layout = () => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-base)' }}>
            {/* Top Banner - Rose Gold */}
            <div style={{
                backgroundColor: 'var(--color-accent)',
                color: 'white',
                textAlign: 'center',
                padding: '0.5rem',
                fontSize: '0.9rem',
                fontWeight: 600
            }}>
                10 million+ searches • 4,839 brands • Community Vetted
            </div>

            {/* Main Navbar */}
            <nav style={{
                backgroundColor: 'white',
                padding: '1rem 2rem',
                borderBottom: '1px solid var(--color-secondary)',
                display: 'grid',
                gridTemplateColumns: '1fr auto 1fr',
                alignItems: 'center',
                position: 'sticky', top: 0, zIndex: 100
            }}>

                {/* Left Links */}
                <div style={{ display: 'flex', gap: '2rem' }}>
                    <Link to="/" style={{ fontWeight: 600, fontSize: '0.9rem', letterSpacing: '1px', color: 'var(--color-text-main)' }}>DISCOVER</Link>
                    <Link to="/about" style={{ fontWeight: 600, fontSize: '0.9rem', letterSpacing: '1px', color: 'var(--color-text-main)' }}>ABOUT</Link>
                </div>

                {/* Center Logo + Title */}
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center' }}>
                    <img src={logo} alt="WorthTheSwap Logo" style={{ height: '40px', objectFit: 'contain' }} />
                    <span style={{
                        fontSize: '1.4rem',
                        fontWeight: 700,
                        color: 'var(--color-text-main)',
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        fontFamily: 'var(--font-heading)'
                    }}>
                        WorthTheSwap
                    </span>
                </Link>

                {/* Right Links */}
                <div style={{ display: 'flex', gap: '2rem', justifyContent: 'flex-end', alignItems: 'center' }}>
                    <Link to="/dashboard" style={{ fontWeight: 600, fontSize: '0.9rem', letterSpacing: '1px', color: 'var(--color-text-main)' }}>DASHBOARD</Link>
                </div>
            </nav>

            <main style={{ flex: 1 }}>
                <Outlet />
            </main>

            <footer style={{
                backgroundColor: 'var(--color-base)',
                padding: '3rem',
                textAlign: 'center',
                borderTop: '1px solid var(--color-secondary)',
                marginTop: 'auto',
                color: 'var(--color-text-muted)'
            }}>
                <p>© 2025 WorthTheSwap. Conscious Clicks.</p>
            </footer>
        </div>
    );
};

export default Layout;
