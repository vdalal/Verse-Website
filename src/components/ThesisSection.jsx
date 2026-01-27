import React from 'react';

const ComparisonItem = ({ title, description, isVerse }) => (
    <div style={{
        padding: '1.5rem 0',
        borderBottom: '1px solid var(--border-color)',
        opacity: isVerse ? 1 : 0.6
    }}>
        <h4 style={{
            color: isVerse ? 'var(--color-accent)' : 'var(--color-text)',
            marginBottom: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
        }}>
            {isVerse && <span style={{ fontSize: '1.2em' }}>✨</span>}
            {title}
        </h4>
        <p style={{ margin: 0, fontSize: '1rem' }}>{description}</p>
    </div>
);

export default function ThesisSection() {
    return (
        <section id="vision" className="section" style={{ background: 'rgba(255,255,255,0.01)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'start' }}>

                    <div>
                        <h2 style={{ marginBottom: '2rem' }}>Why Software is Broken</h2>
                        <p>
                            Most human tasks don't fit the mold of traditional apps. They are situational, temporary, and hyper-specific.
                            Apps require stability, repetition, and a mass market. Your life requires adaptability.
                        </p>
                        <p>
                            This leaves a giant gap: the everyday tasks we care about most have no dedicated tool. We piece them together manually.
                        </p>
                    </div>

                    <div className="glass-panel">
                        <h3 style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                            The Paradigm Shift
                        </h3>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                            <div>
                                <div style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.75rem', color: 'var(--color-text-dim)', marginBottom: '1rem' }}>
                                    The App Model (Legacy)
                                </div>
                                <ComparisonItem title="Monolithic" description="UI + Logic + Data bundled together." />
                                <ComparisonItem title="Fragmented" description="Painful context switching between silos." />
                                <ComparisonItem title="Static" description="One-size-fits-all interfaces." />
                                <ComparisonItem title="Walled Gardens" description="Zero interoperability." />
                            </div>

                            <div>
                                <div style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.75rem', color: 'var(--color-accent)', marginBottom: '1rem' }}>
                                    Verse Model (Future)
                                </div>
                                <ComparisonItem title="Atomic Capabilities" description="Logic decoupled from UI." isVerse />
                                <ComparisonItem title="Unified" description="One interface assembled on the fly." isVerse />
                                <ComparisonItem title="Ephemeral" description="UI appears when needed, vanishes after." isVerse />
                                <ComparisonItem title="Universal" description="Works across web, mobile, AR, agents." isVerse />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
