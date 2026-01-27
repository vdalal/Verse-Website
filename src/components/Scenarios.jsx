import React, { useState } from 'react';

const scenarios = [
    {
        id: 'consumer',
        label: 'For Consumers',
        title: 'Your Tasks Come to You',
        description: "Scenario: You're driving and need dinner reservations.",
        details: [
            "No switching between Maps, Yelp, and OpenTable.",
            "One overlay appears on your dash showing nearby spots with real-time availability.",
            "Book directly and share with friends in one tap.",
            "The interface dissolves once the task is done."
        ]
    },
    {
        id: 'developer',
        label: 'For Developers',
        title: 'Build Once, Run Everywhere',
        description: "Scenario: Building a Payment Feature.",
        details: [
            "Don't build separate UIs for Web, iOS, and Android.",
            "Define the 'Payment' capability once in standardized JSON.",
            "Verse executes it natively on any platform.",
            "Update logic once, deploy instantly to all users."
        ]
    },
    {
        id: 'agent',
        label: 'For AI Agents',
        title: 'The Missing Interface Layer',
        description: "Scenario: Planning a vacation via Chatbot.",
        details: [
            "Instead of a wall of text or rigid links.",
            "A live, interactive booking UI appears directly in the chat.",
            "Modify dates, select seats, and pay without leaving the conversation.",
            "Agents become truly capable applications."
        ]
    }
];

export default function Scenarios() {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <section id="scenarios" className="section" style={{ background: 'linear-gradient(180deg, rgba(5,5,16,0) 0%, rgba(123,97,255,0.05) 100%)' }}>
            <div className="container">
                <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>Unlock New Possibilities</h2>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
                    {scenarios.map((scenario, index) => (
                        <button
                            key={scenario.id}
                            onClick={() => setActiveTab(index)}
                            style={{
                                padding: '0.75rem 1.5rem',
                                borderRadius: '30px',
                                background: activeTab === index ? 'var(--color-primary)' : 'transparent',
                                border: activeTab === index ? 'none' : '1px solid var(--border-color)',
                                color: 'white',
                                cursor: 'pointer',
                                fontSize: '1rem',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            {scenario.label}
                        </button>
                    ))}
                </div>

                <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto', minHeight: '300px' }}>
                    <div key={activeTab} className="animate-fade-in">
                        <h3 style={{ fontSize: '2rem', color: 'var(--color-accent)', marginBottom: '1rem' }}>
                            {scenarios[activeTab].title}
                        </h3>
                        <p style={{ fontSize: '1.2rem', marginBottom: '2rem', fontStyle: 'italic' }}>
                            {scenarios[activeTab].description}
                        </p>
                        <ul style={{ listStyle: 'none' }}>
                            {scenarios[activeTab].details.map((detail, i) => (
                                <li key={i} style={{
                                    marginBottom: '1rem',
                                    display: 'flex',
                                    alignItems: 'start',
                                    gap: '1rem'
                                }}>
                                    <span style={{ color: 'var(--color-primary)' }}>➔</span>
                                    {detail}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
