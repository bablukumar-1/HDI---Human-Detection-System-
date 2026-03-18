import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff, FiShield } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import logo from '../../public/images/logo.png';

/* ── Reusable Input Field ─────────────────────── */
const InputField = ({ label, icon, children, error, aside }) => (
  <div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
      <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', letterSpacing: '0.3px' }}>
        {label}
      </label>
      {aside}
    </div>
    <div style={{
      display: 'flex', alignItems: 'center', gap: '10px',
      background: 'var(--bg-page)', border: `1.5px solid ${error ? '#ef4444' : 'var(--border)'}`,
      borderRadius: '12px', padding: '10px 14px',
      transition: 'border-color 0.2s',
    }}
      onFocusCapture={e => e.currentTarget.style.borderColor = error ? '#ef4444' : 'var(--accent)'}
      onBlurCapture={e => e.currentTarget.style.borderColor = error ? '#ef4444' : 'var(--border)'}
    >
      <span style={{ color: 'var(--text-muted)', display: 'flex', flexShrink: 0 }}>{icon}</span>
      {children}
    </div>
    {error && <p style={{ fontSize: '11px', color: '#ef4444', marginTop: '4px' }}>{error}</p>}
  </div>
);

/* ── Sign In ──────────────────────────────────── */
const SignIn = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const inputStyle = {
    flex: 1, background: 'transparent', border: 'none', outline: 'none',
    fontSize: '14px', color: 'var(--text-primary)',
  };

  const validate = () => {
    const e = {};
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.password) e.password = 'Password is required.';
    else if (form.password.length < 6) e.password = 'Minimum 6 characters.';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--bg-page)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px 16px',
    }}>
      <div style={{
        width: '100%', maxWidth: '900px',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        borderRadius: '28px', overflow: 'hidden',
        boxShadow: '0 24px 64px rgba(0,0,0,0.18)',
        border: '1px solid var(--border)',
      }}>

        {/* ── Left: Branding panel ── */}
        <div style={{
          background: 'var(--gradient-acc)',
          padding: '48px 36px',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          color: '#fff', position: 'relative', overflow: 'hidden',
        }}>
          {/* Background blobs */}
          <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: '-40px', left: '-40px', width: '160px', height: '160px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', pointerEvents: 'none' }} />

          <div style={{ position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '36px' }}>
              <img src={logo} alt="Logo" style={{ width: '48px', height: '48px', borderRadius: '50%', boxShadow: '0 4px 16px rgba(0,0,0,0.3)' }} />
              <div>
                <div style={{ fontWeight: 900, fontSize: '16px', lineHeight: 1 }}>Human Detection</div>
                <div style={{ fontSize: '11px', opacity: 0.8 }}>System · SVSU</div>
              </div>
            </div>

            <h2 style={{ fontSize: '28px', fontWeight: 900, lineHeight: 1.2, marginBottom: '14px' }}>
              Welcome Back 👋
            </h2>
            <p style={{ fontSize: '14px', opacity: 0.85, lineHeight: 1.6, marginBottom: '32px' }}>
              Sign in to access the AI-powered face recognition dashboard and manage attendance records.
            </p>

            {/* Feature list */}
            {['Real-time face detection', 'Automated attendance logs', 'Secure identity verification'].map((f, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <FiShield size={12} />
                </div>
                <span style={{ fontSize: '13px', opacity: 0.9 }}>{f}</span>
              </div>
            ))}
          </div>

          <p style={{ position: 'relative', fontSize: '11px', opacity: 0.6, marginTop: '40px' }}>
            © 2025 Code-Titan · SVSU, Meerut
          </p>
        </div>

        {/* ── Right: Form panel ── */}
        <div style={{ background: 'var(--bg-card)', padding: '48px 36px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>

          {submitted ? (
            <div style={{ textAlign: 'center', padding: '32px 0' }}>
              <div style={{ fontSize: '52px', marginBottom: '12px' }}>✅</div>
              <h2 style={{ fontSize: '22px', fontWeight: 900, color: '#22c55e', marginBottom: '8px' }}>Signed In!</h2>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
                Redirecting you to the dashboard…
              </p>
              <Link to="/dashboard" style={{
                display: 'inline-block', padding: '10px 24px', borderRadius: '12px',
                background: 'var(--gradient-acc)', color: '#fff', fontWeight: 700,
                fontSize: '13px', textDecoration: 'none',
              }}>
                Go to Dashboard →
              </Link>
            </div>
          ) : (
            <>
              <div style={{ marginBottom: '28px' }}>
                <h1 style={{ fontSize: '24px', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 6px' }}>
                  Sign In
                </h1>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>
                  Don't have an account?{' '}
                  <Link to="/signup" style={{ color: 'var(--accent)', fontWeight: 700, textDecoration: 'none' }}>
                    Sign Up
                  </Link>
                </p>
              </div>

              {/* Google */}
              <button type="button" style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                padding: '11px', borderRadius: '12px', cursor: 'pointer', marginBottom: '20px',
                background: 'var(--bg-page)', border: '1.5px solid var(--border)',
                color: 'var(--text-primary)', fontWeight: 600, fontSize: '14px',
                transition: 'border-color 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
              >
                <FcGoogle size={20} /> Continue with Google
              </button>

              {/* Divider */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>or</span>
                <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
              </div>

              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <InputField label="Email Address" icon={<FiMail size={15} />} error={errors.email}>
                  <input type="email" placeholder="you@example.com" value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    style={inputStyle}
                  />
                </InputField>

                <InputField
                  label="Password"
                  icon={<FiLock size={15} />}
                  error={errors.password}
                  aside={
                    <button type="button" style={{ fontSize: '11px', color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
                      Forgot password?
                    </button>
                  }
                >
                  <input type={showPass ? 'text' : 'password'} placeholder="••••••••" value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    style={inputStyle}
                  />
                  <button type="button" onClick={() => setShowPass(v => !v)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', padding: 0 }}>
                    {showPass ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                  </button>
                </InputField>

                <button type="submit" style={{
                  width: '100%', padding: '12px', borderRadius: '12px', border: 'none',
                  background: 'var(--gradient-acc)', color: '#fff', fontWeight: 800,
                  fontSize: '15px', cursor: 'pointer', marginTop: '4px',
                  boxShadow: '0 4px 16px rgba(14,165,233,0.35)', transition: 'opacity 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >
                  Sign In →
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignIn;
