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
        <header className={`header ${scrolled ? 'scrolled' : ''}`}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <a href="#" style={{ fontSize: '1.5rem', fontWeight: '700', color: 'white', textDecoration: 'none', letterSpacing: '-0.03em' }}>
                    Verse
                </a>

                <nav style={{ display: 'flex', gap: '2rem' }}>
                    <a href="#vision" className="nav-link">Vision</a>
                    <a href="#protocol" className="nav-link">Protocol</a>
                    <a href="#developers" className="nav-link">Developers</a>
                </nav>

                <a href="#waitlist" className="btn btn-outline" style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}>
                    Get Access
                </a>
            </div>
        </header>
    );
}
