import React from 'react';

const Step = ({ number, title, description }) => (
    <div className="glass-panel" style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{
            position: 'absolute',
            top: '-20px',
            right: '-20px',
            fontSize: '8rem',
            fontWeight: '800',
            color: 'rgba(255,255,255,0.03)',
            lineHeight: 1
        }}>
            {number}
        </div>
        <h3 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>{title}</h3>
        <p>{description}</p>
    </div>
);

export default function HowItWorks() {
    return (
        <section id="protocol" className="section">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 className="text-gradient">How Verse Works</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto' }}>
                        A protocol that lets any service describe itself, and an AI runtime that renders it anywhere.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem'
                }}>
                    <Step
                        number="01"
                        title="Express Intent"
                        description="User or AI Agent expresses a need via text, voice, or context (e.g., 'Plan dinner for 8 tonight')."
                    />
                    <Step
                        number="02"
                        title="Select Capabilities"
                        description="System identifies and creates a manifest of necessary capabilities (Reservations, Maps, Payments) from the Verse Network."
                    />
                    <Step
                        number="03"
                        title="Instant Assembly"
                        description="The Verse AI Runtime combines these atomic capabilities into a coherent, single-purpose interface."
                    />
                    <Step
                        number="04"
                        title="Native Render"
                        description="The UI is rendered natively on your device—web, mobile, or AR. It exists only as long as practical."
                    />
                </div>
            </div>
        </section>
    );
}
