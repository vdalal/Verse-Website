import React, { useState, useEffect } from 'react';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                height: 'var(--header-height)',
                display: 'flex',
                alignItems: 'center',
                transition: 'all 0.3s ease',
                background: scrolled ? 'rgba(5, 5, 16, 0.8)' : 'transparent',
                backdropFilter: scrolled ? 'blur(12px)' : 'none',
                borderBottom: scrolled ? '1px solid var(--border-color)' : '1px solid transparent'
            }}
        >
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <a href="#" style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: 'white',
                    textDecoration: 'none',
                    letterSpacing: '-0.03em'
                }}>
                    Verse
                </a>

                <nav style={{ display: 'flex', gap: '2rem' }}>
                    <a href="#vision" style={{ color: 'var(--color-text-dim)', textDecoration: 'none', fontSize: '0.9rem' }}>Vision</a>
                    <a href="#protocol" style={{ color: 'var(--color-text-dim)', textDecoration: 'none', fontSize: '0.9rem' }}>Protocol</a>
                    <a href="#developers" style={{ color: 'var(--color-text-dim)', textDecoration: 'none', fontSize: '0.9rem' }}>Developers</a>
                </nav>

                <a href="#waitlist" className="btn btn-outline" style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}>
                    Get Access
                </a>
            </div>
        </header>
    );
}
