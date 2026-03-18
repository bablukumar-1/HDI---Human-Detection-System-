import React, { useState } from 'react';
import ObjectHuman from '../DataJson/human';
import information from '../DataJson/AboutContext';
import {
  FiUsers, FiZap, FiMonitor, FiCpu, FiAlertTriangle, FiTrendingUp,
  FiCheckCircle, FiChevronDown, FiChevronUp, FiExternalLink,
} from 'react-icons/fi';
import {
  SiReact, SiTailwindcss, SiNodedotjs, SiMongodb,
} from 'react-icons/si';

/* ── Section icons map ─────────────────── */
const SECTION_ICONS = {
  '📌 Overview:': <FiMonitor />,
  '🚀 Key Features :': <FiZap />,
  '🛠️ Tech Stack :': <FiCpu />,
  '⚙️ How It Works :': <FiCheckCircle />,
  '💼 Professional Use Cases :': <FiUsers />,
  '🌱 Future Scope :': <FiTrendingUp />,
};

const SECTION_COLORS = [
  'linear-gradient(135deg,#6366f1,#8b5cf6)',
  'linear-gradient(135deg,#0ea5e9,#0284c7)',
  'linear-gradient(135deg,#10b981,#059669)',
  'linear-gradient(135deg,#f59e0b,#d97706)',
  'linear-gradient(135deg,#ef4444,#dc2626)',
  'linear-gradient(135deg,#06b6d4,#0891b2)',
];

const TECH = [
  { icon: <SiReact style={{ color: '#61dafb' }} />, name: 'React.js', desc: 'UI framework' },
  { icon: <SiTailwindcss style={{ color: '#38bdf8' }} />, name: 'Tailwind CSS', desc: 'Styling' },
  { icon: <SiNodedotjs style={{ color: '#539e43' }} />, name: 'face-api.js', desc: 'AI recognition' },
  { icon: <FiCpu style={{ color: '#a78bfa' }} />, name: 'GSAP', desc: 'Animations' },
];

const ROLE_COLORS = {
  faculty: { bg: 'linear-gradient(135deg,#f59e0b,#d97706)', text: '#fff' },
  student: { bg: 'linear-gradient(135deg,#6366f1,#8b5cf6)', text: '#fff' },
};

/* ── Accordion info card ────────────────── */
const InfoCard = ({ title, content, color, icon, index }) => {
  const [open, setOpen] = useState(index === 0);
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: '20px',
      overflow: 'hidden',
      boxShadow: 'var(--card-shadow)',
      transition: 'box-shadow 0.2s',
    }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: '14px',
          padding: '18px 20px', background: 'none', border: 'none',
          cursor: 'pointer', textAlign: 'left',
        }}
      >
        <span style={{
          width: '38px', height: '38px', borderRadius: '10px',
          background: color, display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: '18px', color: '#fff', flexShrink: 0,
        }}>{icon}</span>
        <span style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)', flex: 1 }}>
          {title.replace(/^[^\w]+/, '').replace(' :', '').trim()}
        </span>
        <span style={{ color: 'var(--text-secondary)', fontSize: '18px' }}>
          {open ? <FiChevronUp /> : <FiChevronDown />}
        </span>
      </button>

      {open && (
        <div style={{
          padding: '0 20px 18px 72px',
          borderTop: '1px solid var(--border)',
          paddingTop: '14px',
        }}>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {content.map((c, i) => (
              <li key={i} style={{
                display: 'flex', gap: '8px', alignItems: 'flex-start',
                fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6,
              }}>
                <span style={{ color: 'var(--accent)', marginTop: '3px', flexShrink: 0 }}>›</span>
                {c.description}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

/* ── Developer card ─────────────────────── */
const DeveloperCard = ({ dev }) => {
  const roleColor = dev.role?.toLowerCase() === 'faculty'
    ? ROLE_COLORS.faculty
    : ROLE_COLORS.student;

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: '20px',
      overflow: 'hidden',
      boxShadow: 'var(--card-shadow)',
      transition: 'transform 0.2s, box-shadow 0.2s',
      display: 'flex',
      flexDirection: 'column',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(15,76,129,0.15)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--card-shadow)'; }}
    >
      {/* Image */}
      <div style={{ position: 'relative', height: '180px', overflow: 'hidden' }}>
        <img
          src={dev.imagePath}
          alt={dev.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.6))',
        }} />
        {/* Role badge */}
        <span style={{
          position: 'absolute', top: '10px', right: '10px',
          background: roleColor.bg,
          color: roleColor.text,
          fontSize: '10px', fontWeight: 700, padding: '3px 10px',
          borderRadius: '999px', textTransform: 'uppercase', letterSpacing: '0.5px',
        }}>
          {dev.role}
        </span>
      </div>

      {/* Content */}
      <div style={{ padding: '16px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '4px' }}>
          {dev.name}
        </h3>
        {dev.projectRole && dev.projectRole !== 'no' && (
          <span style={{
            display: 'inline-block',
            background: 'var(--gradient-acc)',
            color: '#fff', fontSize: '11px', fontWeight: 600,
            padding: '3px 10px', borderRadius: '999px', marginBottom: '8px',
          }}>
            {dev.projectRole}
          </span>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
            🏛️ {dev.department} · {dev.college}
          </p>
          <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'monospace' }}>
            #{dev.enrollment_No}
          </p>
        </div>
      </div>
    </div>
  );
};

/* ── Main About Page ─────────────────────── */
const About = () => {
  return (
    <div style={{ background: 'var(--bg-page)', minHeight: '100vh', paddingBottom: '60px' }}>

      {/* ── Hero Banner ── */}
      <div style={{
        background: 'var(--bg-nav)',
        padding: '52px 24px 48px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.12,
          background: 'radial-gradient(ellipse at center, #38bdf8 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative', maxWidth: '700px', margin: '0 auto' }}>
          <p style={{
            display: 'inline-block', fontSize: '12px', fontWeight: 700,
            color: 'rgba(255,255,255,0.6)', letterSpacing: '2px', textTransform: 'uppercase',
            marginBottom: '12px',
          }}>SVSU · Faculty of Engineering & Technology</p>
          <h1 style={{ fontSize: 'clamp(30px, 5vw, 58px)', fontWeight: 900, color: '#fff', lineHeight: 1.1, marginBottom: '14px' }}>
            About the<br />
            <span style={{ color: '#7dd3fc' }}>Human Detection System</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '15px', lineHeight: 1.7 }}>
            An AI-powered face recognition platform developed by engineering students at SVSU to automate attendance and monitor human presence in real-time.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>

        {/* ── Quick Stats ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '14px',
          margin: '32px 0',
        }}>
          {[
            { label: 'Registered Faces', value: '60+', icon: '🧑‍💼' },
            { label: 'AI Models', value: '3', icon: '🤖' },
            { label: 'Tech Stack', value: '5+', icon: '⚙️' },
            { label: 'Team Members', value: '3', icon: '👨‍💻' },
          ].map(s => (
            <div key={s.label} style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: '16px', padding: '18px', textAlign: 'center',
              boxShadow: 'var(--card-shadow)',
            }}>
              <div style={{ fontSize: '24px', marginBottom: '6px' }}>{s.icon}</div>
              <div style={{ fontSize: '28px', fontWeight: 900, color: 'var(--text-primary)' }}>{s.value}</div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* ── Tech Badges ── */}
        <div style={{
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: '20px', padding: '24px', marginBottom: '28px',
          boxShadow: 'var(--card-shadow)',
        }}>
          <h2 style={{ color: 'var(--text-primary)', fontWeight: 800, fontSize: '16px', marginBottom: '16px' }}>
            ⚡ Built With
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            {TECH.map(t => (
              <div key={t.name} style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                background: 'var(--bg-page)', border: '1px solid var(--border)',
                borderRadius: '10px', padding: '8px 14px',
              }}>
                <span style={{ fontSize: '20px' }}>{t.icon}</span>
                <div>
                  <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>{t.name}</p>
                  <p style={{ fontSize: '11px', color: 'var(--text-secondary)', margin: 0 }}>{t.desc}</p>
                </div>
              </div>
            ))}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              background: 'var(--bg-page)', border: '1px solid var(--border)',
              borderRadius: '10px', padding: '8px 14px',
            }}>
              <span style={{ fontSize: '20px' }}>👁️</span>
              <div>
                <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>face-api.js</p>
                <p style={{ fontSize: '11px', color: 'var(--text-secondary)', margin: 0 }}>Face recognition</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Info Accordion ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '40px' }}>
          {information.map((item, i) => (
            <InfoCard
              key={i}
              title={item.title}
              content={item.content}
              color={SECTION_COLORS[i % SECTION_COLORS.length]}
              icon={Object.values(SECTION_ICONS)[i] || <FiCheckCircle />}
              index={i}
            />
          ))}
        </div>

        {/* ── Team Section ── */}
        <div>
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <h2 style={{ fontSize: 'clamp(22px, 4vw, 36px)', fontWeight: 900, color: 'var(--text-primary)' }}>
              👨‍💻 Meet the Team
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '6px' }}>
              Engineers and innovators behind the Human Detection System
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '24px',
          }}>
            {ObjectHuman.slice(0, 3).map((dev, i) => (
              <DeveloperCard key={i} dev={dev} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
