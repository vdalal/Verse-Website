import React from 'react';

export default function ManifestoSection() {
    return (
        <section className="section" style={{ position: 'relative', overflow: 'hidden' }}>
            <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                <div style={{
                    border: '1px solid var(--color-primary)',
                    display: 'inline-block',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '4px',
                    color: 'var(--color-primary)',
                    fontFamily: 'monospace',
                    fontSize: '0.8rem',
                    marginBottom: '2rem',
                    letterSpacing: '0.1em'
                }}>
                    MANIFESTO v1.0
                </div>

                <h2 style={{ fontSize: '3.5rem', lineHeight: '1.1', marginBottom: '2rem' }}>
                    Software moves at the <br />
                    <span style={{ color: '#fff' }}>speed of thought.</span>
                </h2>

                <div style={{ fontSize: '1.25rem', lineHeight: '1.8', color: 'var(--color-text-dim)', margin: '0 auto', maxWidth: '750px' }}>
                    <p style={{ marginBottom: '1.5rem' }}>
                        We are the builders who believe that tools should not dictate the work.
                        That an interface should be as fluid as the intent behind it.
                        That the separation between "user" and "developer" is a legacy constraint.
                    </p>
                    <p>
                        Verse is not just a protocol. It is a return to agency.
                        <strong style={{ color: '#fff', fontWeight: '500' }}> To owning your digital environment. </strong>
                    </p>
                </div>
            </div>
        </section>
    );
}
