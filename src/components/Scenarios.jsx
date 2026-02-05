import React, { useState } from 'react';

const scenarios = [
    {
        id: 'consumer',
        label: 'Context-Based Filters',
        title: 'The Impossible Search',
        description: "Problem: Traditional filters can't handle long-tail requests. You want Adidas sneakers, size 6, red soles, for winter.",
        details: [
            "Current: User applies 15 filters, still gets irrelevant results.",
            "Verse: Generates a bespoke UI with exactly those parameters pre-filtered.",
            "Result: 'Show me size 6 winter sneakers with red soles' -> Instant custom interface.",
            "No more hunting through dropdown menus."
        ]
    },
    {
        id: 'enterprise',
        label: 'Just-in-Time Admin',
        title: 'The Unused Dashboard',
        description: "Problem: Admin panels are bloated because they try to cover every edge case (e.g., 'Report on inactive users').",
        details: [
            "Current: Build a permanent 'Reporting' tab that gets used once a year.",
            "Verse: 'Revoke access for users inactive > 90 days and export log.'",
            "Result: A disposable 'Compliance Tool' appears, executes the task, and vanishes.",
            "Zero maintenance overhead."
        ]
    },
    {
        id: 'decision',
        label: 'Complex Decisions',
        title: 'Decision Overload',
        description: "Problem: High-stakes decisions involve juggling too many variables (budget, safety, timing, preferences).",
        details: [
            "Scenario: 'Book a flight avoiding conflict zones, < 3h layover, under $1200.'",
            "Verse: Agent analyzes thousands of options and generates a 'Decision UI'.",
            "Result: You see only the 3 viable options with clear trade-offs visualised.",
            "Move from data paralysis to confident action."
        ]
    }
];

export default function Scenarios() {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <section id="scenarios" className="section" style={{ background: 'linear-gradient(180deg, rgba(5,5,16,0) 0%, rgba(123,97,255,0.05) 100%)' }}>
            <div className="container">
                <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Unlock New Possibilities</h2>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                    {scenarios.map((scenario, index) => (
                        <button
                            key={scenario.id}
                            onClick={() => setActiveTab(index)}
                            className={`tab-button ${activeTab === index ? 'active' : ''}`}
                        >
                            {scenario.label}
                        </button>
                    ))}
                </div>

                <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto', minHeight: '250px' }}>
                    <div key={activeTab} className="fade-in-up">
                        <h3 style={{ fontSize: '2rem', color: 'var(--color-accent)', marginBottom: '0.75rem' }}>
                            {scenarios[activeTab].title}
                        </h3>
                        <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem', fontStyle: 'italic', color: 'var(--color-text-dim)' }}>
                            {scenarios[activeTab].description}
                        </p>
                        <ul className="scenario-list" style={{ listStyle: 'none' }}>
                            {scenarios[activeTab].details.map((detail, i) => (
                                <li key={i}>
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
