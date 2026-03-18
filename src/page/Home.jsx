import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import FaceRecognition from '../FaceDetection';
import {
  MdOutlineFaceRetouchingNatural,
  MdOutlineDashboard,
  MdOutlineAssignment,
} from 'react-icons/md';
import { FiShield, FiCamera, FiAlertTriangle, FiUsers, FiClock, FiActivity } from 'react-icons/fi';

/* ── Sub-components ─────────────────────────────────────── */

const StatItem = ({ value, label, icon }) => (
  <div style={{
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    boxShadow: 'var(--card-shadow)',
    borderRadius: '16px',
    padding: '20px 16px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
    textAlign: 'center',
  }}>
    <div style={{ fontSize: '22px', color: 'var(--accent)' }}>{icon}</div>
    <div style={{ fontSize: '28px', fontWeight: 900, color: 'var(--text-primary)' }}>{value}</div>
    <div style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</div>
  </div>
);

const FeatureCard = ({ icon, title, desc, color, to }) => (
  <Link to={to} style={{ textDecoration: 'none' }}>
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      boxShadow: 'var(--card-shadow)',
      borderRadius: '20px',
      padding: '24px',
      transition: 'all 0.25s ease',
      height: '100%',
      cursor: 'pointer',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.boxShadow = '0 12px 40px rgba(15,76,129,0.14)';
        e.currentTarget.style.borderColor = 'var(--accent-light)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'var(--card-shadow)';
        e.currentTarget.style.borderColor = 'var(--border)';
      }}
    >
      <div style={{
        width: '52px', height: '52px', borderRadius: '14px',
        background: color, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '24px', marginBottom: '14px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      }}>
        {icon}
      </div>
      <h3 style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '16px', marginBottom: '8px' }}>
        {title}
      </h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.6' }}>{desc}</p>
    </div>
  </Link>
);

const StepItem = ({ num, title, desc }) => (
  <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
    <div style={{
      minWidth: '36px', height: '36px', borderRadius: '50%',
      background: 'var(--gradient-acc)', color: '#fff',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: 900, fontSize: '14px', boxShadow: '0 3px 10px rgba(15,76,129,0.3)',
      flexShrink: 0,
    }}>
      {num}
    </div>
    <div>
      <h4 style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '14px', marginBottom: '4px' }}>{title}</h4>
      <p style={{ color: 'var(--text-secondary)', fontSize: '12px', lineHeight: '1.6' }}>{desc}</p>
    </div>
  </div>
);

/* ── Section wrapper for visual separation ── */
const Section = ({ children, style = {} }) => (
  <section style={{
    background: 'var(--bg-card2)',
    border: '1px solid var(--border-light)',
    borderRadius: '24px',
    padding: '36px 32px',
    marginBottom: '28px',
    ...style,
  }}>
    {children}
  </section>
);

const SectionTitle = ({ children }) => (
  <h2 style={{
    color: 'var(--text-primary)',
    fontSize: '22px',
    fontWeight: 900,
    marginBottom: '24px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  }}>
    {children}
  </h2>
);

/* ── Page ─────────────────────────────────────────────── */
const Home = () => {
  const heroRef = useRef(null);
  const statsRef = useRef(null);

  useGSAP(() => {
    gsap.from(heroRef.current?.children || [], {
      y: 40, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
    });
    gsap.from(statsRef.current?.children || [], {
      y: 30, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out', delay: 0.5,
    });
  }, []);

  return (
    <div style={{ background: 'var(--bg-page)', minHeight: '100vh', padding: '0 0 60px' }}>

      {/* ── HERO ─────────────────────────────── */}
      <div style={{
        background: 'var(--bg-nav)',
        paddingTop: '60px',
        paddingBottom: '60px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* decorative glow */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.15,
          background: 'radial-gradient(ellipse at center top, #38bdf8 0%, transparent 65%)',
          pointerEvents: 'none',
        }} />

        <div ref={heroRef} style={{ position: 'relative', maxWidth: '860px', margin: '0 auto', padding: '0 24px' }}>
          {/* Live badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '999px', padding: '6px 16px', marginBottom: '20px',
          }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80', display: 'inline-block', animation: 'pulse 2s infinite' }} />
            <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}>
              Live System · SVSU · 2025
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 900, color: '#fff', lineHeight: 1.1, marginBottom: '16px' }}>
            Human{' '}
            <span style={{ color: '#7dd3fc' }}>Detection</span>
            {' '}System
          </h1>

          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '16px', maxWidth: '560px', margin: '0 auto 28px', lineHeight: 1.7 }}>
            Real-time face recognition powered by{' '}
            <span style={{ color: '#7dd3fc', fontWeight: 600 }}>face-api.js</span>
            {' '}— identify registered individuals, log attendance, and flag unknown visitors instantly.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
            <a href="#live-camera"
              style={{
                padding: '12px 28px', borderRadius: '999px', color: '#fff', fontWeight: 700,
                background: 'linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.08))',
                border: '1px solid rgba(255,255,255,0.3)', textDecoration: 'none', fontSize: '15px',
              }}>
              🎥 Start Detection
            </a>
            <Link to="/dashboard"
              style={{
                padding: '12px 28px', borderRadius: '999px', color: 'var(--accent)', fontWeight: 700,
                background: '#fff', textDecoration: 'none', fontSize: '15px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              }}>
              📊 View Dashboard
            </Link>
            <Link to="/attendance"
              style={{
                padding: '12px 28px', borderRadius: '999px', color: '#fff', fontWeight: 700,
                background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.25)',
                textDecoration: 'none', fontSize: '15px',
              }}>
              📋 Attendance
            </Link>
          </div>
        </div>
      </div>

      {/* ── CONTENT AREA ─────────────────────── */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px 0' }}>

        {/* Stats */}
        <div ref={statsRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px', marginBottom: '28px' }}>
          <StatItem icon={<FiUsers />} value="60+" label="Registered Faces" />
          <StatItem icon={<FiActivity />} value="⚡" label="Real-time Detection" />
          <StatItem icon={<FiClock />} value="30s" label="Entry Cooldown" />
          <StatItem icon={<FiShield />} value="AI" label="face-api.js Powered" />
        </div>

        {/* What Can It Do */}
        <Section>
          <SectionTitle>🚀 What Can It Do?</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            <FeatureCard
              icon={<FiCamera style={{ color: '#fff' }} />}
              title="Live Face Recognition"
              desc="Matches live webcam feed against 60+ registered faces in real-time every second."
              color="linear-gradient(135deg,#6366f1,#8b5cf6)"
              to="/#live-camera"
            />
            <FeatureCard
              icon={<MdOutlineDashboard style={{ color: '#fff' }} />}
              title="Dashboard Management"
              desc="Add, edit, delete student and faculty profiles with persistent local storage."
              color="linear-gradient(135deg,#0ea5e9,#0284c7)"
              to="/dashboard"
            />
            <FeatureCard
              icon={<MdOutlineAssignment style={{ color: '#fff' }} />}
              title="Attendance Tracking"
              desc="Auto-logs every recognition event with timestamp. Export as CSV."
              color="linear-gradient(135deg,#10b981,#059669)"
              to="/attendance"
            />
            <FeatureCard
              icon={<FiAlertTriangle style={{ color: '#fff' }} />}
              title="Unknown Visitor Alert"
              desc="Captures and stores snapshots of unrecognized individuals with timestamp."
              color="linear-gradient(135deg,#f59e0b,#ef4444)"
              to="/attendance"
            />
          </div>
        </Section>

        {/* How It Works */}
        <Section>
          <SectionTitle>⚙️ How It Works</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
            {[
              { num: '1', title: 'Load AI Models', desc: 'SSD MobileNet v1, Face Landmark 68, and Face Recognition Net models are loaded from /public/models.' },
              { num: '2', title: 'Build Face Matcher', desc: 'Registered profile photos are converted into 128-dimensional face embeddings and stored in a FaceMatcher.' },
              { num: '3', title: 'Detect & Identify', desc: 'Every second, live webcam frames are scanned. Detected faces are matched against the embeddings.' },
              { num: '4', title: 'Log & Alert', desc: 'Matches are logged to attendance history. Unknowns are captured as images and flagged immediately.' },
            ].map(s => <StepItem key={s.num} {...s} />)}
          </div>
        </Section>

        {/* Live Camera label */}
        <div id="live-camera" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', scrollMarginTop: '80px' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444', display: 'inline-block', animation: 'pulse 1.2s ease-in-out infinite' }} />
          <h2 style={{ color: 'var(--text-primary)', fontWeight: 900, fontSize: '22px' }}>Live Camera</h2>
          <span style={{
            fontSize: '11px', color: '#fff', fontWeight: 700, padding: '2px 10px',
            borderRadius: '999px', background: 'var(--gradient-acc)',
          }}>LIVE</span>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '16px' }}>
          Allow camera access to start face recognition. Detects &amp; identifies faces every second.
        </p>

        {/* Camera section card */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: 'var(--card-shadow)',
        }}>
          <FaceRecognition />
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};

export default Home;