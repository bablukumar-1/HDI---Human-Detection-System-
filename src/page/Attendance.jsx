import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    FiUsers, FiClock, FiAlertTriangle, FiDownload,
    FiTrash2, FiRefreshCw, FiSearch, FiX, FiCheckCircle,
} from 'react-icons/fi';
import { MdOutlineFaceRetouchingNatural } from 'react-icons/md';
import { useToast } from '../components/Toast';

/* ── Stat card ─────────────────────────── */
const StatCard = ({ icon, label, value, gradient }) => (
    <div style={{
        background: gradient,
        borderRadius: '18px',
        padding: '20px 16px',
        textAlign: 'center',
        color: '#fff',
        boxShadow: '0 6px 24px rgba(0,0,0,0.18)',
    }}>
        <div style={{ fontSize: '24px', marginBottom: '4px' }}>{icon}</div>
        <div style={{ fontSize: '36px', fontWeight: 900, lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: '12px', opacity: 0.85, marginTop: '5px' }}>{label}</div>
    </div>
);

/* ── Timestamp pill ────────────────────── */
const TimePill = ({ t }) => (
    <span style={{
        display: 'inline-flex', alignItems: 'center', gap: '4px',
        background: 'var(--bg-page)', border: '1px solid var(--border)',
        borderRadius: '8px', padding: '3px 8px',
        fontSize: '11px', color: 'var(--text-secondary)',
        whiteSpace: 'nowrap',
    }}>
        <FiClock size={10} style={{ flexShrink: 0 }} /> {t}
    </span>
);

/* ── Unknown face card ─────────────────── */
const UnknownCard = ({ imgObj, idx }) => (
    <div style={{
        borderRadius: '14px', overflow: 'hidden',
        border: '1.5px solid rgba(249,115,22,0.35)',
        background: 'var(--bg-card)',
        boxShadow: 'var(--card-shadow)',
        transition: 'transform 0.2s, box-shadow 0.2s',
    }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(249,115,22,0.2)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--card-shadow)'; }}
    >
        <img
            src={imgObj.image}
            alt={`Unknown ${idx + 1}`}
            style={{ width: '100%', height: '90px', objectFit: 'cover', display: 'block' }}
        />
        <div style={{
            background: 'rgba(249,115,22,0.12)',
            textAlign: 'center', padding: '5px 6px',
            fontSize: '10px', color: '#f97316', fontWeight: 600,
        }}>
            {imgObj.timestamp}
        </div>
    </div>
);

/* ── Main Component ────────────────────── */
const Attendance = () => {
    const { showSuccess, showInfo } = useToast();
    const [entryHistory, setEntryHistory] = useState({});
    const [unknownImages, setUnknownImages] = useState([]);
    const [search, setSearch] = useState('');

    const loadData = () => {
        const history = localStorage.getItem('entryHistory');
        const unknown = localStorage.getItem('unknownFaces');
        if (history) { try { setEntryHistory(JSON.parse(history)); } catch { } }
        if (unknown) {
            try {
                const data = JSON.parse(unknown);
                setUnknownImages(Array.isArray(data.unknownImages) ? data.unknownImages : []);
            } catch { }
        }
    };

    useEffect(() => { loadData(); }, []);

    const totalEntries = Object.values(entryHistory).reduce((a, t) => a + t.length, 0);
    const uniquePeople = Object.keys(entryHistory).length;

    const handleClear = () => {
        localStorage.removeItem('entryHistory');
        localStorage.removeItem('unknownFaces');
        setEntryHistory({}); setUnknownImages([]);
        showInfo('Attendance history cleared.');
    };

    const handleExportCSV = () => {
        const rows = [['Name', 'Times Detected', 'Entry Timestamps']];
        Object.entries(entryHistory).forEach(([name, times]) => {
            rows.push([name, times.length, times.join(' | ')]);
        });
        const csv = rows.map(r => r.map(c => `"${c}"`).join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = `attendance_${new Date().toLocaleDateString('en-IN').replace(/\//g, '-')}.csv`;
        a.click(); URL.revokeObjectURL(url);
        showSuccess('Attendance exported as CSV!');
    };

    const filteredEntries = Object.entries(entryHistory).filter(([name]) =>
        name.toLowerCase().includes(search.toLowerCase())
    );

    const STATS = [
        { icon: <FiUsers />, label: 'Total Entries', value: totalEntries, gradient: 'linear-gradient(135deg,#6366f1,#8b5cf6)' },
        { icon: <MdOutlineFaceRetouchingNatural />, label: 'Unique People', value: uniquePeople, gradient: 'linear-gradient(135deg,#0ea5e9,#0284c7)' },
        { icon: <FiAlertTriangle />, label: 'Unknown Alerts', value: unknownImages.length, gradient: 'linear-gradient(135deg,#f97316,#ea580c)' },
    ];

    return (
        <div style={{ background: 'var(--bg-page)', minHeight: '100vh', paddingBottom: '60px' }}>

            {/* ── Hero banner ── */}
            <div style={{
                background: 'var(--bg-nav)', padding: '46px 24px 38px',
                textAlign: 'center', position: 'relative', overflow: 'hidden',
            }}>
                <div style={{
                    position: 'absolute', inset: 0, opacity: 0.1,
                    background: 'radial-gradient(ellipse at center,#38bdf8 0%,transparent 70%)',
                    pointerEvents: 'none',
                }} />
                <div style={{ position: 'relative' }}>
                    <MdOutlineFaceRetouchingNatural style={{ fontSize: '44px', color: '#7dd3fc', marginBottom: '10px' }} />
                    <h1 style={{ fontSize: 'clamp(26px,5vw,50px)', fontWeight: 900, color: '#fff', margin: '0 0 8px', lineHeight: 1.1 }}>
                        Attendance Report
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', margin: 0 }}>
                        Live logs from the Face Recognition system
                    </p>
                </div>
            </div>

            <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 20px 0' }}>

                {/* ── Stat cards ── */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '16px', marginBottom: '28px',
                    maxWidth: '600px',
                }}>
                    {STATS.map((s, i) => <StatCard key={i} {...s} />)}
                </div>

                {/* ── Toolbar ── */}
                <div style={{
                    display: 'flex', flexWrap: 'wrap', gap: '10px',
                    alignItems: 'center', justifyContent: 'space-between',
                    marginBottom: '16px',
                }}>
                    {/* Search */}
                    <div style={{
                        display: 'flex', alignItems: 'center', gap: '8px',
                        flex: 1, minWidth: '200px', maxWidth: '380px',
                        background: 'var(--bg-card)', border: '1px solid var(--border)',
                        borderRadius: '12px', padding: '9px 14px', boxShadow: 'var(--card-shadow)',
                    }}>
                        <FiSearch style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                        <input
                            type="text" value={search} onChange={e => setSearch(e.target.value)}
                            placeholder="Search by name…"
                            style={{
                                flex: 1, background: 'transparent', border: 'none',
                                outline: 'none', fontSize: '13px', color: 'var(--text-primary)',
                            }}
                        />
                        {search && (
                            <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', padding: 0 }}>
                                <FiX size={14} />
                            </button>
                        )}
                    </div>

                    {/* Action buttons */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        <button onClick={loadData} style={{
                            display: 'flex', alignItems: 'center', gap: '6px',
                            padding: '8px 14px', borderRadius: '10px', fontSize: '13px',
                            fontWeight: 600, cursor: 'pointer',
                            background: 'var(--bg-card)', border: '1px solid var(--border)',
                            color: 'var(--text-secondary)',
                        }}>
                            <FiRefreshCw size={13} /> Refresh
                        </button>
                        <button
                            onClick={handleExportCSV} disabled={uniquePeople === 0}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '6px',
                                padding: '8px 16px', borderRadius: '10px', fontSize: '13px',
                                fontWeight: 700, cursor: uniquePeople === 0 ? 'not-allowed' : 'pointer',
                                background: uniquePeople === 0 ? 'var(--bg-card)' : 'linear-gradient(135deg,#22c55e,#16a34a)',
                                color: uniquePeople === 0 ? 'var(--text-muted)' : '#fff',
                                border: '1px solid var(--border)',
                                opacity: uniquePeople === 0 ? 0.5 : 1,
                                boxShadow: uniquePeople === 0 ? 'none' : '0 2px 10px rgba(34,197,94,0.35)',
                            }}
                        >
                            <FiDownload size={13} /> Export CSV
                        </button>
                        <button onClick={handleClear} style={{
                            display: 'flex', alignItems: 'center', gap: '6px',
                            padding: '8px 16px', borderRadius: '10px', fontSize: '13px',
                            fontWeight: 700, cursor: 'pointer', border: 'none',
                            background: 'linear-gradient(135deg,#ef4444,#dc2626)',
                            color: '#fff', boxShadow: '0 2px 10px rgba(239,68,68,0.35)',
                        }}>
                            <FiTrash2 size={13} /> Clear
                        </button>
                    </div>
                </div>

                {/* ── Known Entries table ── */}
                <div style={{
                    background: 'var(--bg-card)', border: '1px solid var(--border)',
                    borderRadius: '20px', overflow: 'hidden',
                    boxShadow: 'var(--card-shadow)', marginBottom: '32px',
                }}>
                    {/* Table header */}
                    <div style={{ padding: '18px 22px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
                        <h2 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
                            <FiCheckCircle style={{ color: 'var(--accent)' }} /> Known Entries
                        </h2>
                        <span style={{
                            fontSize: '12px', fontWeight: 600,
                            background: 'var(--bg-page)', border: '1px solid var(--border)',
                            borderRadius: '999px', padding: '3px 12px', color: 'var(--text-secondary)',
                        }}>
                            {filteredEntries.length} records
                        </span>
                    </div>

                    {filteredEntries.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '56px 24px', color: 'var(--text-muted)' }}>
                            <MdOutlineFaceRetouchingNatural style={{ fontSize: '52px', opacity: 0.25, marginBottom: '12px' }} />
                            <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-secondary)', margin: '0 0 6px' }}>
                                {search ? 'No matching records' : 'No attendance records yet'}
                            </p>
                            <p style={{ fontSize: '13px', margin: 0 }}>
                                {search ? 'Try a different name' : <>Run face recognition from the{' '}
                                    <Link to="/" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>Home page</Link>
                                    {' '}to start logging.</>}
                            </p>
                        </div>
                    ) : (
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                                <thead>
                                    <tr style={{
                                        background: 'var(--gradient-acc)',
                                        fontSize: '11px', fontWeight: 700, textTransform: 'uppercase',
                                        letterSpacing: '0.5px', color: '#fff',
                                    }}>
                                        <th style={{ padding: '12px 18px', textAlign: 'left', width: '40px' }}>#</th>
                                        <th style={{ padding: '12px 18px', textAlign: 'left' }}>Name</th>
                                        <th style={{ padding: '12px 18px', textAlign: 'left' }}>Detections</th>
                                        <th style={{ padding: '12px 18px', textAlign: 'left' }}>Entry Timestamps</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredEntries.map(([name, times], i) => (
                                        <tr
                                            key={name}
                                            style={{
                                                borderBottom: '1px solid var(--border)',
                                                background: i % 2 === 0 ? 'transparent' : 'var(--bg-page)',
                                                transition: 'background 0.15s',
                                            }}
                                            onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-glow, rgba(14,165,233,0.06))'}
                                            onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? 'transparent' : 'var(--bg-page)'}
                                        >
                                            <td style={{ padding: '12px 18px', color: 'var(--text-muted)', fontFamily: 'monospace', fontSize: '12px' }}>
                                                {i + 1}
                                            </td>
                                            <td style={{ padding: '12px 18px', fontWeight: 700, color: 'var(--text-primary)' }}>
                                                {name}
                                            </td>
                                            <td style={{ padding: '12px 18px' }}>
                                                <span style={{
                                                    display: 'inline-block',
                                                    background: 'rgba(14,165,233,0.12)', border: '1px solid rgba(14,165,233,0.25)',
                                                    borderRadius: '999px', padding: '3px 12px',
                                                    fontSize: '12px', fontWeight: 700, color: 'var(--accent)',
                                                }}>
                                                    {times.length}×
                                                </span>
                                            </td>
                                            <td style={{ padding: '10px 18px' }}>
                                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                                                    {times.map((t, idx) => <TimePill key={idx} t={t} />)}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* ── Unknown Faces ── */}
                {unknownImages.length > 0 && (
                    <div style={{
                        background: 'var(--bg-card)', border: '1px solid rgba(249,115,22,0.3)',
                        borderRadius: '20px', overflow: 'hidden', boxShadow: 'var(--card-shadow)',
                    }}>
                        <div style={{
                            padding: '18px 22px', borderBottom: '1px solid rgba(249,115,22,0.2)',
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px',
                        }}>
                            <h2 style={{
                                fontSize: '16px', fontWeight: 800, color: '#f97316',
                                display: 'flex', alignItems: 'center', gap: '8px', margin: 0,
                            }}>
                                <FiAlertTriangle /> Unknown Face Alerts
                            </h2>
                            <span style={{
                                fontSize: '12px', fontWeight: 700,
                                background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.3)',
                                borderRadius: '999px', padding: '3px 12px', color: '#f97316',
                            }}>
                                {unknownImages.length} detected
                            </span>
                        </div>
                        <div style={{
                            padding: '18px 22px',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
                            gap: '12px',
                        }}>
                            {unknownImages.map((imgObj, idx) => <UnknownCard key={idx} imgObj={imgObj} idx={idx} />)}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Attendance;
