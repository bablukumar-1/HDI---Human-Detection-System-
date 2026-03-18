import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiCheckCircle } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { FaGithub, FaFacebook } from 'react-icons/fa';
import logo from '../../public/images/logo.png';

/* ── Reusable Input Field ─────────────────────── */
const InputField = ({ label, icon, children, error }) => (
  <div>
    <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '6px', letterSpacing: '0.3px' }}>
      {label}
    </label>
    <div style={{
      display: 'flex', alignItems: 'center', gap: '10px',
      background: 'var(--bg-page)', border: `1.5px solid ${error ? '#ef4444' : 'var(--border)'}`,
      borderRadius: '12px', padding: '10px 14px', transition: 'border-color 0.2s',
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

/* ── Password strength indicator ─────────────── */
const StrengthBar = ({ password }) => {
  const len = password.length;
  const strength = len === 0 ? 0 : len < 6 ? 1 : len < 10 ? 2 : 3;
  const colors = ['transparent', '#ef4444', '#f97316', '#22c55e'];
  const labels = ['', 'Weak', 'Fair', 'Strong'];
  return (
    <div>
      <div style={{ display: 'flex', gap: '4px', marginTop: '6px' }}>
        {[1, 2, 3].map(i => (
          <div key={i} style={{ flex: 1, height: '3px', borderRadius: '99px', background: strength >= i ? colors[strength] : 'var(--border)', transition: 'background 0.3s' }} />
        ))}
      </div>
      {strength > 0 && (
        <p style={{ fontSize: '10px', color: colors[strength], marginTop: '3px', fontWeight: 600 }}>
          {labels[strength]}
        </p>
      )}
    </div>
  );
};

/* ── Sign Up ──────────────────────────────────── */
const SignUp = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const inputStyle = {
    flex: 1, background: 'transparent', border: 'none', outline: 'none',
    fontSize: '14px', color: 'var(--text-primary)',
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.password) e.password = 'Password is required.';
    else if (form.password.length < 6) e.password = 'Minimum 6 characters.';
    if (form.confirm !== form.password) e.confirm = 'Passwords do not match.';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSubmitted(true);
  };

  const SOCIAL = [
    { Icon: FcGoogle, label: 'Google', style: { background: 'var(--bg-page)', border: '1.5px solid var(--border)', color: 'var(--text-primary)' } },
    { Icon: FaGithub, label: 'GitHub', style: { background: '#24292e', border: '1.5px solid #24292e', color: '#fff' } },
    { Icon: FaFacebook, label: 'Facebook', style: { background: '#1877f2', border: '1.5px solid #1877f2', color: '#fff' } },
  ];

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
          background: 'linear-gradient(135deg,#6366f1 0%,#8b5cf6 50%,#ec4899 100%)',
          padding: '48px 36px',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          color: '#fff', position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '180px', height: '180px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)', pointerEvents: 'none' }} />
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
              Join the Platform 🚀
            </h2>
            <p style={{ fontSize: '14px', opacity: 0.85, lineHeight: 1.6, marginBottom: '32px' }}>
              Create your account to start managing face recognition, attendance tracking, and identity verification.
            </p>

            {/* Benefits */}
            {['Free account, no credit card needed', 'Access all Detection Hub tools', 'Export attendance reports as CSV'].map((f, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <FiCheckCircle size={12} />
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
        <div style={{ background: 'var(--bg-card)', padding: '40px 36px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>

          {submitted ? (
            <div style={{ textAlign: 'center', padding: '24px 0' }}>
              <div style={{ fontSize: '52px', marginBottom: '12px' }}>🎉</div>
              <h2 style={{ fontSize: '22px', fontWeight: 900, color: '#22c55e', marginBottom: '8px' }}>Account Created!</h2>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
                Welcome, <strong style={{ color: 'var(--text-primary)' }}>{form.name}</strong>! You can now sign in.
              </p>
              <Link to="/signin" style={{
                display: 'inline-block', padding: '10px 24px', borderRadius: '12px',
                background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#fff',
                fontWeight: 700, fontSize: '13px', textDecoration: 'none',
              }}>
                Sign In Now →
              </Link>
            </div>
          ) : (
            <>
              <div style={{ marginBottom: '24px' }}>
                <h1 style={{ fontSize: '24px', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 6px' }}>
                  Create Account
                </h1>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>
                  Already have an account?{' '}
                  <Link to="/signin" style={{ color: 'var(--accent)', fontWeight: 700, textDecoration: 'none' }}>
                    Sign In
                  </Link>
                </p>
              </div>

              {/* Social buttons */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                {SOCIAL.map(({ Icon, label, style: s }) => (
                  <button key={label} type="button" style={{
                    flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                    padding: '9px 0', borderRadius: '10px', cursor: 'pointer',
                    fontSize: '12px', fontWeight: 600, transition: 'opacity 0.2s', ...s,
                  }}
                    onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
                    onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                  >
                    <Icon size={16} /> {label}
                  </button>
                ))}
              </div>

              {/* Divider */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>or</span>
                <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
              </div>

              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <InputField label="Full Name" icon={<FiUser size={15} />} error={errors.name}>
                  <input type="text" placeholder="Bablu Kumar" value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    style={inputStyle}
                  />
                </InputField>

                <InputField label="Email Address" icon={<FiMail size={15} />} error={errors.email}>
                  <input type="email" placeholder="you@example.com" value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    style={inputStyle}
                  />
                </InputField>

                <div>
                  <InputField label="Password" icon={<FiLock size={15} />} error={errors.password}>
                    <input type={showPass ? 'text' : 'password'} placeholder="••••••••" value={form.password}
                      onChange={e => setForm({ ...form, password: e.target.value })}
                      style={inputStyle}
                    />
                    <button type="button" onClick={() => setShowPass(v => !v)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', padding: 0 }}>
                      {showPass ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                    </button>
                  </InputField>
                  <StrengthBar password={form.password} />
                </div>

                <InputField label="Confirm Password" icon={<FiLock size={15} />} error={errors.confirm}>
                  <input type={showConfirm ? 'text' : 'password'} placeholder="••••••••" value={form.confirm}
                    onChange={e => setForm({ ...form, confirm: e.target.value })}
                    style={inputStyle}
                  />
                  <button type="button" onClick={() => setShowConfirm(v => !v)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', padding: 0 }}>
                    {showConfirm ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                  </button>
                </InputField>

                <button type="submit" style={{
                  width: '100%', padding: '12px', borderRadius: '12px', border: 'none',
                  background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
                  color: '#fff', fontWeight: 800, fontSize: '15px', cursor: 'pointer', marginTop: '4px',
                  boxShadow: '0 4px 16px rgba(99,102,241,0.35)', transition: 'opacity 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >
                  Create Account →
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignUp;
