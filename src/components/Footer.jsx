import React from 'react';

export default function Footer() {
    return (
        <footer style={{
            padding: '4rem 0',
            borderTop: '1px solid var(--border-color)',
            marginTop: 'auto'
        }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>

                <div id="waitlist" style={{ marginBottom: '4rem', maxWidth: '600px' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Ready to shape the future?</h2>
                    <p style={{ marginBottom: '2rem' }}>
                        We're building the protocol for the next generation of software. Join us.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            style={{
                                padding: '1rem 1.5rem',
                                borderRadius: '50px',
                                border: '1px solid var(--border-color)',
                                background: 'rgba(255,255,255,0.05)',
                                color: 'white',
                                minWidth: '300px',
                                outline: 'none'
                            }}
                        />
                        <button className="btn btn-primary">Join Waitlist</button>
                    </div>
                </div>

                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    width: '100%',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '2rem'
                }}>
                    <div style={{ fontWeight: 'bold', fontSize: '1.5rem' }}>Verse</div>

                    <div style={{ display: 'flex', gap: '2rem', color: 'var(--color-text-dim)' }}>
                        <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy</a>
                        <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms</a>
                        <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Twitter</a>
                        <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>GitHub</a>
                    </div>

                    <div style={{ color: 'var(--color-text-dim)', fontSize: '0.875rem' }}>
                        © {new Date().getFullYear()} Verse Protocol.
                    </div>
                </div>
            </div>
        </footer>
    );
}
