import React, { useEffect, useState } from 'react';

export default function Hero() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth) * 20,
                y: (e.clientY / window.innerHeight) * 20
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <section className="section" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            overflow: 'hidden',
            paddingTop: 'calc(var(--header-height) + 1rem)'
        }}>
            {/* Dynamic Background Elements */}
            <div className="animate-float" style={{
                position: 'absolute',
                top: '20%',
                right: '10%',
                width: '500px',
                height: '500px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(123,97,255,0.15) 0%, rgba(0,0,0,0) 70%)',
                zIndex: -1,
                transform: `translate(${mousePosition.x * -1}px, ${mousePosition.y * -1}px)`
            }} />
            <div className="animate-float" style={{
                position: 'absolute',
                bottom: '10%',
                left: '-10%',
                width: '700px',
                height: '700px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(0,240,255,0.1) 0%, rgba(0,0,0,0) 70%)',
                animationDelay: '1s',
                zIndex: -1,
                transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
            }} />

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: '800px' }} className="fade-in-up">
                    <div className="hero-badge">
                        The Future of Interface
                    </div>

                    <h1 style={{ lineHeight: '1.1', marginBottom: '0.75rem' }}>
                        The Next Era of Services.<br />
                        <span className="text-gradient">Intent-Driven. Context-Aware.</span>
                    </h1>

                    <p style={{ fontSize: '1.25rem', maxWidth: '600px', marginBottom: '1.5rem', color: 'var(--color-text-dim)' }}>
                        Verse is a protocol that enables a new class of software. We empower services to adapt instantly to your intent, delivering efficient outcomes without the friction of monolithic apps.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <a href="#vision" className="btn btn-primary">
                            Read the Vision
                        </a>
                        <a href="#protocol" className="btn btn-outline">
                            View Protocol
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
