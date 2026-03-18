import React from 'react';
import { Link } from 'react-router-dom';
import {
    FiGrid, FiClipboard, FiCamera, FiArrowRight,
    FiShield, FiActivity, FiUsers, FiClock,
    FiCheckCircle, FiDatabase, FiZap,
} from 'react-icons/fi';
import { MdOutlineFaceRetouchingNatural } from 'react-icons/md';

/* ── Tool cards data ─────────────── */
const TOOLS = [
    {
        to: '/dashboard',
        icon: <FiGrid />,
        emoji: '📊',
        title: 'Dashboard',
        subtitle: 'Profile Management',
        description:
            'Add, edit and delete student and faculty profiles. Manage 60+ registered face profiles with persistent local storage. Search, filter by role, and export data.',
        features: ['Add / Edit / Delete profiles', 'Role-based filtering', 'Real-time search', 'Persistent storage'],
        gradient: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
        gradientSoft: 'rgba(99,102,241,0.08)',
        borderActive: 'rgba(99,102,241,0.3)',
        badge: 'Core',
        badgeBg: 'rgba(99,102,241,0.15)',
        badgeColor: '#818cf8',
    },
    {
        to: '/attendance',
        icon: <FiClipboard />,
        emoji: '📋',
        title: 'Attendance Report',
        subtitle: 'Logs & Analytics',
        description:
            'View every face detection event with timestamps. Filter known vs. unknown entries, search by name, export the full log as CSV, and clear history.',
        features: ['Timestamped detection logs', 'Known / Unknown filter', 'CSV export', 'Unknown face snapshots'],
        gradient: 'linear-gradient(135deg,#10b981,#059669)',
        gradientSoft: 'rgba(16,185,129,0.08)',
        borderActive: 'rgba(16,185,129,0.3)',
        badge: 'Analytics',
        badgeBg: 'rgba(16,185,129,0.15)',
        badgeColor: '#34d399',
    },
    {
        to: '/auth',
        icon: <MdOutlineFaceRetouchingNatural />,
        emoji: '🔐',
        title: 'Face Authentication',
        subtitle: 'Identity Verification',
        description:
            'Verify a person\'s identity in real-time. Upload a photo or use your live webcam to match against all registered profiles using 128-D face embeddings.',
        features: ['Live webcam capture', 'Photo upload support', 'Confidence score', 'Access granted / denied'],
        gradient: 'linear-gradient(135deg,#0ea5e9,#0284c7)',
        gradientSoft: 'rgba(14,165,233,0.08)',
        borderActive: 'rgba(14,165,233,0.3)',
        badge: 'AI',
        badgeBg: 'rgba(14,165,233,0.15)',
        badgeColor: '#38bdf8',
    },
];

const STATS = [
    { icon: <FiUsers />, value: '60+', label: 'Registered Faces' },
    { icon: <FiZap />, value: '30fps', label: 'Detection Speed' },
    { icon: <FiDatabase />, value: '128-D', label: 'Face Embeddings' },
    { icon: <FiShield />, value: '97%', label: 'Accuracy Rate' },
    { icon: <FiClock />, value: '30s', label: 'Entry Cooldown' },
    { icon: <FiActivity />, value: 'Live', label: 'Real-time Feed' },
];

/* ── Small components ─────────────── */
const StatCard = ({ icon, value, label }) => (
    <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '16px',
        padding: '18px 14px',
        textAlign: 'center',
        boxShadow: 'var(--card-shadow)',
    }}>
        <div style={{ fontSize: '20px', color: 'var(--accent)', marginBottom: '6px' }}>{icon}</div>
        <div style={{ fontSize: '24px', fontWeight: 900, color: 'var(--text-primary)' }}>{value}</div>
        <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>{label}</div>
    </div>
);

const ToolCard = ({ tool }) => (
    <div style={{
        background: 'var(--bg-card)',
        border: `1px solid var(--border)`,
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: 'var(--card-shadow)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
    }}
        onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-6px)';
            e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.15)';
            e.currentTarget.style.borderColor = tool.borderActive;
        }}
        onMouseLeave={e => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'var(--card-shadow)';
            e.currentTarget.style.borderColor = 'var(--border)';
        }}
    >
        {/* Top gradient strip */}
        <div style={{ height: '5px', background: tool.gradient }} />

        {/* Card body */}
        <div style={{ padding: '26px', flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>

            {/* Header row */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
                {/* Icon */}
                <div style={{
                    width: '52px', height: '52px', borderRadius: '14px',
                    background: tool.gradient, flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '24px', color: '#fff', boxShadow: `0 6px 20px ${tool.borderActive}`,
                }}>
                    {tool.icon}
                </div>
                {/* Badge */}
                <span style={{
                    fontSize: '11px', fontWeight: 700, letterSpacing: '0.5px',
                    background: tool.badgeBg, color: tool.badgeColor,
                    padding: '4px 12px', borderRadius: '999px',
                    border: `1px solid ${tool.borderActive}`,
                }}>
                    {tool.badge}
                </span>
            </div>

            {/* Title */}
            <div>
                <h3 style={{ fontSize: '22px', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 2px' }}>
                    {tool.title}
                </h3>
                <p style={{ fontSize: '12px', fontWeight: 600, color: tool.badgeColor, margin: 0 }}>
                    {tool.subtitle}
                </p>
            </div>

            {/* Description */}
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>
                {tool.description}
            </p>

            {/* Features list */}
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '7px' }}>
                {tool.features.map((f, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                        <FiCheckCircle style={{ color: tool.badgeColor, flexShrink: 0, fontSize: '14px' }} />
                        {f}
                    </li>
                ))}
            </ul>
        </div>

        {/* CTA footer */}
        <div style={{ padding: '0 26px 22px' }}>
            <Link to={tool.to} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                padding: '12px', borderRadius: '12px',
                background: tool.gradient, color: '#fff',
                textDecoration: 'none', fontWeight: 700, fontSize: '14px',
                boxShadow: `0 4px 16px ${tool.borderActive}`,
                transition: 'opacity 0.2s',
            }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
                Open {tool.title}
                <FiArrowRight />
            </Link>
        </div>
    </div>
);

/* ── Workflow steps ───────────────── */
const WorkflowSteps = () => {
    const steps = [
        { num: '1', icon: <FiUsers />, color: '#6366f1', title: 'Register', desc: 'Add student/faculty profiles with photos in the Dashboard.' },
        { num: '2', icon: <FiCamera />, color: '#0ea5e9', title: 'Detect', desc: 'Live webcam feed detects and matches faces in real-time.' },
        { num: '3', icon: <FiActivity />, color: '#10b981', title: 'Log', desc: 'Every match is auto-logged with a timestamp to the Attendance Report.' },
        { num: '4', icon: <FiShield />, color: '#f59e0b', title: 'Authenticate', desc: 'Use Face Auth to verify any individual on-demand.' },
    ];
    return (
        <div style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: '24px', padding: '32px', boxShadow: 'var(--card-shadow)',
            marginBottom: '40px',
        }}>
            <h2 style={{ fontSize: '20px', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '24px', textAlign: 'center' }}>
                ⚙️ How the Detection Hub Works
            </h2>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '20px',
            }}>
                {steps.map((s, i) => (
                    <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '10px' }}>
                        <div style={{
                            width: '52px', height: '52px', borderRadius: '50%',
                            background: `${s.color}20`, border: `2px solid ${s.color}40`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '22px', color: s.color, position: 'relative',
                        }}>
                            {s.icon}
                            <span style={{
                                position: 'absolute', top: '-6px', right: '-6px',
                                width: '18px', height: '18px', borderRadius: '50%',
                                background: s.color, color: '#fff', fontSize: '10px',
                                fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>{s.num}</span>
                        </div>
                        <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>{s.title}</h4>
                        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>{s.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

/* ── Main Page ─────────────────────── */
const DetectionHub = () => {
    return (
        <div style={{ background: 'var(--bg-page)', minHeight: '100vh', paddingBottom: '60px' }}>

            {/* ── Hero ── */}
            <div style={{
                background: 'var(--bg-nav)',
                padding: '56px 24px 48px',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
            }}>
                {/* Radial glow */}
                <div style={{
                    position: 'absolute', inset: 0, opacity: 0.12,
                    background: 'radial-gradient(ellipse at 50% 0%, #38bdf8 0%, transparent 65%)',
                    pointerEvents: 'none',
                }} />

                <div style={{ position: 'relative', maxWidth: '700px', margin: '0 auto' }}>
                    {/* Eyebrow */}
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px',
                        background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
                        borderRadius: '999px', padding: '6px 16px', marginBottom: '18px',
                    }}>
                        <FiShield style={{ color: '#7dd3fc' }} />
                        <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)', fontWeight: 600, letterSpacing: '0.5px' }}>
                            AI-Powered Detection Suite
                        </span>
                    </div>

                    <h1 style={{ fontSize: 'clamp(32px,6vw,64px)', fontWeight: 900, color: '#fff', lineHeight: 1.1, marginBottom: '14px' }}>
                        Detection<br />
                        <span style={{ color: '#7dd3fc' }}>Hub</span>
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '15px', maxWidth: '520px', margin: '0 auto 28px', lineHeight: 1.7 }}>
                        Your central command for AI face recognition — manage profiles, track attendance, and authenticate identities all in one place.
                    </p>

                    {/* Quick launch buttons */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
                        {TOOLS.map(t => (
                            <Link key={t.to} to={t.to} style={{
                                display: 'flex', alignItems: 'center', gap: '7px',
                                padding: '9px 20px', borderRadius: '999px',
                                background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)',
                                color: '#fff', textDecoration: 'none', fontSize: '13px', fontWeight: 600,
                                transition: 'background 0.2s',
                            }}
                                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
                                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
                            >
                                <span style={{ fontSize: '15px' }}>{t.emoji}</span> {t.title}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 0' }}>

                {/* Stats row */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                    gap: '14px',
                    marginBottom: '36px',
                }}>
                    {STATS.map((s, i) => <StatCard key={i} {...s} />)}
                </div>

                {/* How it works workflow */}
                <WorkflowSteps />

                {/* ── 3 tool cards ── */}
                <div style={{ marginBottom: '40px' }}>
                    <h2 style={{ fontSize: '20px', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '20px' }}>
                        🛠️ Available Tools
                    </h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '24px',
                    }}>
                        {TOOLS.map((tool) => <ToolCard key={tool.to} tool={tool} />)}
                    </div>
                </div>

                {/* ── Quick access tips ── */}
                <div style={{
                    background: 'var(--bg-card)', border: '1px solid var(--border)',
                    borderRadius: '20px', padding: '24px',
                    boxShadow: 'var(--card-shadow)',
                }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '14px' }}>
                        💡 Quick Tips
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                        {[
                            { icon: '🧑‍💻', tip: 'Start with Dashboard to add faces before running detection.' },
                            { icon: '📸', tip: 'Use clear, front-facing, well-lit photos for maximum accuracy.' },
                            { icon: '📋', tip: 'Export Attendance as CSV for offline records.' },
                            { icon: '🔐', tip: 'Face Auth validates any individual in under 2 seconds.' },
                        ].map((t, i) => (
                            <div key={i} style={{
                                display: 'flex', gap: '10px', alignItems: 'flex-start',
                                background: 'var(--bg-page)', border: '1px solid var(--border)',
                                borderRadius: '12px', padding: '12px 14px',
                            }}>
                                <span style={{ fontSize: '18px', flexShrink: 0 }}>{t.icon}</span>
                                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>{t.tip}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DetectionHub;
