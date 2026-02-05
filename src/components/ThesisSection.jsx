import React from 'react';

const ComparisonItem = ({ title, description, isVerse }) => (
    <div className={`comparison-item ${isVerse ? 'verse' : ''}`}>
        <h4 className="comparison-title">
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
                <div className="grid-cols-auto" style={{ alignItems: 'start', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem' }}>

                    <div>
                        <h2 className="fade-in-up">The Evolution of Software</h2>
                        <p className="fade-in-up" style={{ animationDelay: '0.1s' }}>
                            We are moving from a world of general-purpose tools to intent-driven outcomes.
                            Traditional apps provide the stable foundation; Verse provides the adaptive layer that connects them to your immediate needs.
                        </p>
                        <p className="fade-in-up" style={{ animationDelay: '0.2s' }}>
                            It's not about replacing apps—it's about freeing the capabilities trapped inside them to work for you, exactly when you need them.
                        </p>
                    </div>

                    <div className="glass-panel fade-in-up" style={{ animationDelay: '0.3s' }}>
                        <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                            A New Class of Service
                        </h3>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                            <div>
                                <div style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.75rem', color: 'var(--color-text-dim)', marginBottom: '1rem' }}>
                                    The App Model (Foundation)
                                </div>
                                <ComparisonItem title="Broad" description="Designed for general user bases." />
                                <ComparisonItem title="Siloed" description="Deep functionality within walls." />
                                <ComparisonItem title="Persistent" description="Always installed, always present." />
                                <ComparisonItem title="Stable" description="Consistent interface for all." />
                            </div>

                            <div>
                                <div style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.75rem', color: 'var(--color-accent)', marginBottom: '1rem' }}>
                                    Verse Model (Evolution)
                                </div>
                                <ComparisonItem title="Specific" description="Tailored to your exact intent." isVerse />
                                <ComparisonItem title="Fluid" description="Orchestrates capabilities across silos." isVerse />
                                <ComparisonItem title="Ephemeral" description="Appears for the task, then vanishes." isVerse />
                                <ComparisonItem title="Adaptive" description="Renders natively for your context." isVerse />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
