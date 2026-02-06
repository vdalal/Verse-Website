import React from 'react';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-content">

                <div id="waitlist" style={{ maxWidth: '600px' }}>
                    <div style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', color: 'var(--color-accent)', marginBottom: '1rem', fontWeight: 'bold' }}>
                        Community & Builders
                    </div>
                    <h2 className="fade-in-up" style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>Join the Tribe.</h2>
                    <p className="fade-in-up" style={{ marginBottom: '1rem', animationDelay: '0.1s' }}>
                        Verse is currently in private beta for builders. Request access to the protocol or join the discussion.
                    </p>
                    <div className="fade-in-up" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', animationDelay: '0.2s' }}>
                        <input
                            type="email"
                            placeholder="github_username"
                            className="footer-input"
                        />
                        <button className="btn btn-primary">Request Access</button>
                    </div>
                </div>

                <div className="footer-bottom fade-in-up" style={{ animationDelay: '0.3s' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '1.5rem', background: 'linear-gradient(to right, #fff, #7B61FF)', WebkitBackgroundClip: 'text', color: 'transparent' }}>
                        Verse
                    </div>

                    <div className="footer-links">
                        <a href="#">Read the Manifest</a>
                        <a href="#">RFCs (GitHub)</a>
                        <a href="#">Discord</a>
                        <a href="#">Twitter</a>
                    </div>

                    <div style={{ color: 'var(--color-text-dim)', fontSize: '0.875rem' }}>
                        © {new Date().getFullYear()} Verse Protocol.
                    </div>
                </div>
            </div>
        </footer>
    );
}
