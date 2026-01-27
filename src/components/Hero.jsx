import React from 'react';

export default function Hero() {
    return (
        <section style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            paddingTop: 'var(--header-height)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Abstract Background Elements */}
            <div className="animate-float" style={{
                position: 'absolute',
                top: '20%',
                right: '10%',
                width: '400px',
                height: '400px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(123,97,255,0.2) 0%, rgba(0,0,0,0) 70%)',
                zIndex: -1,
                pointerEvents: 'none'
            }} />
            <div className="animate-float" style={{
                position: 'absolute',
                bottom: '10%',
                left: '-5%',
                width: '600px',
                height: '600px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(0,240,255,0.1) 0%, rgba(0,0,0,0) 70%)',
                animationDelay: '1s',
                zIndex: -1,
                pointerEvents: 'none'
            }} />

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: '800px' }}>
                    <div style={{
                        display: 'inline-block',
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        background: 'rgba(123, 97, 255, 0.1)',
                        border: '1px solid rgba(123, 97, 255, 0.2)',
                        color: 'var(--color-primary)',
                        fontSize: '0.875rem',
                        marginBottom: '2rem',
                        fontWeight: 500
                    }}>
                        The Future of Interface
                    </div>

                    <h1 style={{ marginBottom: '1.5rem', lineHeight: '1.1' }}>
                        The End of Apps.<br />
                        <span className="text-gradient">Context-Defined Interfaces.</span>
                    </h1>

                    <p style={{ fontSize: '1.25rem', maxWidth: '600px', marginBottom: '3rem' }}>
                        Verse is a protocol for intent-based, ephemeral software. We replace monolithic apps with personalized interfaces generated on the fly, right when you need them.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <a href="#vision" className="btn btn-primary">
                            Read the Vision
                        </a>
                        <a href="#demo" className="btn btn-outline">
                            View Protocol
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
