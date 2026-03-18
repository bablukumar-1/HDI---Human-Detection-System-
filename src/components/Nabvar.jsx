import React, { useRef, useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../../public/images/logo.png';
import subhartiLogo from '../../public/images/subharti.png';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import {
  FiMenu, FiX, FiChevronDown,
  FiMoon, FiSun, FiShield,
  FiHome, FiInfo, FiCamera, FiGrid, FiClipboard, FiLogIn, FiUserPlus,
} from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

/* ── Window width hook ─────────────────────────── */
const useWindowWidth = () => {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const h = () => setWidth(window.innerWidth);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);
  return width;
};

/* ── Pill-shaped dark mode toggle ─────────────── */
const PillToggle = ({ compact = false }) => {
  const { darkMode, toggleDarkMode } = useTheme();
  const w = compact ? 44 : 52;
  const h = compact ? 24 : 28;
  const circle = compact ? 16 : 20;
  const pad = compact ? 3 : 4;

  return (
    <button
      onClick={toggleDarkMode}
      title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      aria-label="Toggle dark mode"
      style={{
        width: `${w}px`, height: `${h}px`, borderRadius: '999px',
        background: darkMode ? 'rgba(56,189,248,0.3)' : 'rgba(255,255,255,0.2)',
        border: '2px solid rgba(255,255,255,0.35)',
        position: 'relative', cursor: 'pointer', flexShrink: 0,
        transition: 'background 0.3s',
      }}
    >
      <span style={{
        position: 'absolute',
        top: `${pad - 2}px`,
        left: darkMode ? `${w - circle - pad + 2}px` : `${pad - 2}px`,
        width: `${circle}px`, height: `${circle}px`,
        borderRadius: '50%', background: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: `${circle * 0.55}px`,
        transition: 'left 0.3s',
        boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
      }}>
        {darkMode
          ? <FiMoon style={{ color: '#0ea5e9' }} />
          : <FiSun style={{ color: '#f59e0b' }} />}
      </span>
    </button>
  );
};

const HUB_LINKS = [
  { to: '/hub', icon: <FiShield />, label: 'Hub Overview', desc: 'All Detection tools at a glance', highlight: true },
  { to: '/dashboard', icon: <FiGrid />, label: 'Dashboard', desc: 'Manage enrolled people' },
  { to: '/attendance', icon: <FiClipboard />, label: 'Attendance Report', desc: 'View logs & export CSV' },
  { to: '/auth', icon: <FiCamera />, label: 'Face Authentication', desc: 'Real-time verification' },
];

/* ── Main Navbar ────────────────────────────────── */
const Navbar = () => {
  const navRef = useRef(null);
  const width = useWindowWidth();
  const isMobile = width < 768;

  const [menuOpen, setMenuOpen] = useState(false);
  const [hubOpen, setHubOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useGSAP(() => {
    gsap.from(navRef.current, { y: -70, opacity: 0, duration: 0.6, ease: 'power3.out' });
  }, []);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 6);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  useEffect(() => { setMenuOpen(false); setHubOpen(false); }, [location]);

  // Close hub dropdown on mobile if menu closes
  useEffect(() => { if (!menuOpen) setHubOpen(false); }, [menuOpen]);

  const isActive = (p) => location.pathname === p;

  const activeStyle = { fontWeight: 700, color: '#fff', borderBottom: '2px solid rgba(255,255,255,0.8)', paddingBottom: '2px' };
  const normalStyle = { fontWeight: 500, color: 'rgba(255,255,255,0.85)', borderBottom: '2px solid transparent', paddingBottom: '2px' };

  const DesktopLink = ({ to, children }) => (
    <Link to={to}
      style={{
        textDecoration: 'none', fontSize: '14px', transition: 'opacity 0.2s',
        ...(isActive(to) ? activeStyle : normalStyle),
      }}
      onMouseEnter={e => { if (!isActive(to)) e.currentTarget.style.color = '#fff'; }}
      onMouseLeave={e => { if (!isActive(to)) e.currentTarget.style.color = 'rgba(255,255,255,0.85)'; }}
    >
      {children}
    </Link>
  );

  return (
    <nav ref={navRef} style={{
      position: 'sticky', top: 0, zIndex: 1000,
      background: 'var(--bg-nav)',
      boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.25)' : 'none',
      transition: 'box-shadow 0.3s',
    }}>

      {/* ═══ Main bar ═══ */}
      <div style={{
        maxWidth: '1280px', margin: '0 auto',
        padding: '0 20px', height: '64px',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', gap: '12px',
      }}>

        {/* LEFT — University logo */}
        <Link to="/" style={{ textDecoration: 'none', flexShrink: 0, lineHeight: 0 }}>
          <img src={subhartiLogo} alt="Subharti University"
            style={{ height: '38px', width: 'auto', maxWidth: isMobile ? '110px' : '200px', objectFit: 'contain' }} />
        </Link>

        {/* CENTER — Brand mark */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 1, overflow: 'hidden' }}>
          <img src={logo} alt="HDS Logo" style={{
            height: '38px', width: '38px', borderRadius: '50%', flexShrink: 0,
            border: '2px solid rgba(255,255,255,0.3)', objectFit: 'cover',
          }} />
          {!isMobile && (
            <span style={{ color: '#fff', fontWeight: 800, fontSize: '14px', lineHeight: 1.25, whiteSpace: 'nowrap' }}>
              Human Detection<br />
              <span style={{ fontWeight: 400, opacity: 0.7, fontSize: '11px' }}>System · SVSU</span>
            </span>
          )}
        </Link>

        {/* RIGHT — Desktop nav */}
        {!isMobile && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexShrink: 0 }}>

            <DesktopLink to="/">Home</DesktopLink>
            <DesktopLink to="/about">About</DesktopLink>

            {/* Detection Hub dropdown */}
            <div style={{ position: 'relative' }} onMouseLeave={() => setHubOpen(false)}>
              <button
                onMouseEnter={() => setHubOpen(true)}
                onClick={() => setHubOpen(v => !v)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '4px',
                  fontSize: '14px', fontWeight: 500, color: 'rgba(255,255,255,0.85)', padding: 0,
                }}
              >
                Detection Hub
                <FiChevronDown style={{ transition: 'transform 0.2s', transform: hubOpen ? 'rotate(180deg)' : 'none' }} />
              </button>

              {hubOpen && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 14px)', left: '50%',
                  transform: 'translateX(-50%)', zIndex: 50,
                  background: 'var(--bg-card)', border: '1px solid var(--border)',
                  borderRadius: '16px', boxShadow: '0 16px 48px rgba(0,0,0,0.2)',
                  padding: '8px', minWidth: '270px',
                }}>
                  {/* little caret */}
                  <div style={{
                    position: 'absolute', top: '-7px', left: '50%', transform: 'translateX(-50%)',
                    width: '12px', height: '12px', background: 'var(--bg-card)',
                    border: '1px solid var(--border)', borderBottom: 'none', borderRight: 'none',
                    transform: 'translateX(-50%) rotate(45deg)',
                  }} />
                  {HUB_LINKS.map(link => (
                    <Link key={link.to} to={link.to} onClick={() => setHubOpen(false)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '12px',
                        padding: '10px 14px', borderRadius: '10px', textDecoration: 'none',
                        background: isActive(link.to) ? 'var(--accent-glow)' : 'transparent',
                        transition: 'background 0.15s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-glow)'}
                      onMouseLeave={e => e.currentTarget.style.background = isActive(link.to) ? 'var(--accent-glow)' : 'transparent'}
                    >
                      <span style={{ color: 'var(--accent)', fontSize: '18px' }}>{link.icon}</span>
                      <div>
                        <p style={{ margin: 0, fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>{link.label}</p>
                        <p style={{ margin: 0, fontSize: '11px', color: 'var(--text-secondary)' }}>{link.desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/signin" style={{
              color: '#fff', textDecoration: 'none', fontSize: '14px', fontWeight: 500,
              padding: '6px 18px', borderRadius: '999px',
              border: '1.5px solid rgba(255,255,255,0.35)',
            }}>Sign In</Link>

            <Link to="/signup" style={{
              background: '#fff', color: 'var(--accent)',
              textDecoration: 'none', fontSize: '14px', fontWeight: 700,
              padding: '7px 18px', borderRadius: '999px',
              boxShadow: '0 3px 12px rgba(0,0,0,0.15)',
            }}>Sign Up</Link>

            <PillToggle />
          </div>
        )}

        {/* RIGHT — Mobile controls */}
        {isMobile && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
            <PillToggle compact />
            <button
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Toggle menu"
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: '#fff', fontSize: '26px', lineHeight: 1, padding: '2px',
              }}
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        )}
      </div>

      {/* ═══ Mobile menu slide-down ═══ */}
      {isMobile && menuOpen && (
        <div style={{
          background: 'var(--bg-nav)',
          borderTop: '1px solid rgba(255,255,255,0.12)',
          padding: '12px 20px 24px',
        }}>
          {/* Primary links */}
          {[
            { to: '/', icon: <FiHome />, label: 'Home' },
            { to: '/about', icon: <FiInfo />, label: 'About' },
          ].map(l => (
            <Link key={l.to} to={l.to} style={{
              color: isActive(l.to) ? '#7dd3fc' : 'rgba(255,255,255,0.85)',
              textDecoration: 'none', fontWeight: isActive(l.to) ? 700 : 500,
              fontSize: '15px', display: 'flex', alignItems: 'center',
              gap: '10px', padding: '13px 4px',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
            }}>
              <span style={{ opacity: 0.7 }}>{l.icon}</span> {l.label}
            </Link>
          ))}

          {/* Hub section */}
          <p style={{
            fontSize: '10px', color: 'rgba(255,255,255,0.35)',
            letterSpacing: '1.5px', textTransform: 'uppercase',
            padding: '14px 4px 6px', margin: 0,
          }}>Detection Hub</p>

          {HUB_LINKS.map(l => (
            <Link key={l.to} to={l.to} style={{
              color: isActive(l.to) ? '#7dd3fc' : 'rgba(255,255,255,0.85)',
              textDecoration: 'none', fontWeight: isActive(l.to) ? 700 : 500,
              fontSize: '15px', display: 'flex', alignItems: 'center',
              gap: '10px', padding: '13px 4px',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
            }}>
              <span style={{ color: '#7dd3fc', opacity: 0.9 }}>{l.icon}</span> {l.label}
            </Link>
          ))}

          {/* Auth buttons */}
          <div style={{ display: 'flex', gap: '10px', marginTop: '18px' }}>
            <Link to="/signin" style={{
              flex: 1, textAlign: 'center', color: '#fff', fontWeight: 600,
              fontSize: '14px', textDecoration: 'none', padding: '11px',
              borderRadius: '12px', border: '1.5px solid rgba(255,255,255,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
            }}>
              <FiLogIn /> Sign In
            </Link>
            <Link to="/signup" style={{
              flex: 1, textAlign: 'center', fontWeight: 700,
              fontSize: '14px', textDecoration: 'none', padding: '11px',
              borderRadius: '12px', background: '#fff', color: 'var(--accent)',
              boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
            }}>
              <FiUserPlus /> Sign Up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
