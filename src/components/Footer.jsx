import React from 'react';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-content">

                <div id="waitlist" style={{ maxWidth: '600px' }}>
                    <h2 className="fade-in-up" style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>Ready to shape the future?</h2>
                    <p className="fade-in-up" style={{ marginBottom: '1rem', animationDelay: '0.1s' }}>
                        We're building the protocol for the next generation of software. Join us.
                    </p>
                    <div className="fade-in-up" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', animationDelay: '0.2s' }}>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="footer-input"
                        />
                        <button className="btn btn-primary">Join Waitlist</button>
                    </div>
                </div>

                <div className="footer-bottom fade-in-up" style={{ animationDelay: '0.3s' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '1.5rem', background: 'linear-gradient(to right, #fff, #7B61FF)', WebkitBackgroundClip: 'text', color: 'transparent' }}>
                        Verse
                    </div>

                    <div className="footer-links">
                        <a href="#">Privacy</a>
                        <a href="#">Terms</a>
                        <a href="#">Twitter</a>
                        <a href="#">GitHub</a>
                    </div>

                    <div style={{ color: 'var(--color-text-dim)', fontSize: '0.875rem' }}>
                        © {new Date().getFullYear()} Verse Protocol.
                    </div>
                </div>
            </div>
        </footer>
    );
}
