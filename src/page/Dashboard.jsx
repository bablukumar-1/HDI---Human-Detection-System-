import React, { useState, useRef, useMemo } from 'react';
import humanData from '../DataJson/human';
import {
  FiEdit, FiTrash2, FiSearch, FiPlus, FiX,
  FiUsers, FiBookOpen, FiAward, FiRefreshCw,
  FiCamera, FiUploadCloud, FiDownload, FiBarChart2,
  FiChevronDown, FiEye,
} from 'react-icons/fi';
import { useToast } from '../components/Toast';

const ROLE_ALL = 'All';
const DEPT_ALL = 'All Depts';

const defaultNewCandidate = {
  name: '', role: 'Student', department: '', college: 'SITE',
  enrollment_No: '', projectRole: 'no', batch: '2022-2026',
  imagePath: '/images/bablu.jpg',
};

/* ── Reusable modal field ─────────────────────── */
const Field = ({ label, name, val, onChange, type = 'text' }) => (
  <div>
    <label style={{
      display: 'block', fontSize: '12px', fontWeight: 700,
      color: 'var(--text-secondary)', marginBottom: '5px', letterSpacing: '0.3px',
    }}>
      {label}
    </label>
    <input
      type={type} name={name} value={val} onChange={onChange}
      style={{
        width: '100%', padding: '9px 12px', fontSize: '14px',
        borderRadius: '10px', outline: 'none',
        background: 'var(--bg-page)', color: 'var(--text-primary)',
        border: '1.5px solid var(--border)', boxSizing: 'border-box',
        transition: 'border-color 0.2s',
      }}
      onFocus={e => e.target.style.borderColor = 'var(--accent)'}
      onBlur={e => e.target.style.borderColor = 'var(--border)'}
    />
  </div>
);

/* ── Image uploader ───────────────────────────── */
const ImageUploader = ({ value, onChange }) => {
  const inputRef = useRef();
  const [drag, setDrag] = useState(false);

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => onChange(e.target.result);
    reader.readAsDataURL(file);
  };

  const onDrop = (e) => {
    e.preventDefault(); setDrag(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const preview = value && value !== '/images/bablu.jpg' ? value : null;

  return (
    <div>
      <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '8px', letterSpacing: '0.3px' }}>
        Profile Photo
      </label>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <div style={{
          width: '72px', height: '72px', borderRadius: '50%', flexShrink: 0,
          background: 'var(--bg-page)', border: '2px solid var(--border)',
          overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {preview
            ? <img src={preview} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
            : <FiCamera size={24} style={{ color: 'var(--text-muted)' }} />
          }
        </div>
        <div
          onClick={() => inputRef.current.click()}
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={onDrop}
          style={{
            flex: 1, border: `2px dashed ${drag ? 'var(--accent)' : 'var(--border)'}`,
            borderRadius: '12px', padding: '14px 16px', textAlign: 'center',
            cursor: 'pointer', transition: 'all 0.2s',
            background: drag ? 'rgba(14,165,233,0.06)' : 'var(--bg-page)',
          }}
        >
          <FiUploadCloud size={20} style={{ color: 'var(--accent)', marginBottom: '4px' }} />
          <p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)', margin: '2px 0 0' }}>
            Click or drag &amp; drop
          </p>
          <p style={{ fontSize: '11px', color: 'var(--text-muted)', margin: '2px 0 0' }}>JPG, PNG, WEBP · max 5 MB</p>
        </div>
      </div>
      {preview && (
        <button type="button" onClick={() => onChange('/images/bablu.jpg')} style={{
          marginTop: '8px', fontSize: '11px', color: '#ef4444',
          background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.25)',
          borderRadius: '8px', padding: '4px 12px', cursor: 'pointer', fontWeight: 600,
        }}>
          ✕ Remove photo
        </button>
      )}
      <input ref={inputRef} type="file" accept="image/*" style={{ display: 'none' }}
        onChange={(e) => handleFile(e.target.files[0])}
      />
    </div>
  );
};

/* ── Live Face Capture Modal ───────────────────── */
class LiveFaceCaptureModal extends React.Component {
  constructor(props) {
    super(props);
    this.videoRef = React.createRef();
    this.canvasRef = React.createRef();
    this.stream = null;
    this._mounted = false;
    this.state = {
      step: 1,
      captured: null,
      cameraError: null,
      form: {
        name: '', role: 'Student', enrollment_No: '', department: '',
        college: 'SITE', batch: '2022-2026', projectRole: '',
      },
    };
  }

  componentDidMount() {
    this._mounted = true;
    this.startCamera();
  }

  componentWillUnmount() {
    this._mounted = false;
    this.stopCamera();
  }

  startCamera = async () => {
    if (this.stream) return; // already running
    if (!this._mounted) return;
    this.setState({ cameraError: null });
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      this.stream = stream;
      if (this._mounted && this.videoRef.current) {
        this.videoRef.current.srcObject = stream;
      }
    } catch {
      if (this._mounted) {
        this.setState({ cameraError: 'Camera access denied or unavailable. Please allow camera permission and try again.' });
      }
    }
  };

  stopCamera = () => {
    if (this.stream) {
      this.stream.getTracks().forEach(t => t.stop());
      this.stream = null;
    }
  };

  handleCapture = () => {
    const video = this.videoRef.current;
    const canvas = this.canvasRef.current;
    if (!video || !canvas) return;
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataURL = canvas.toDataURL('image/jpeg', 0.85);
    this.setState({ captured: dataURL });
  };

  handleRetake = () => {
    this.setState({ captured: null }, () => {
      this.stream = null;
      this.startCamera();
    });
  };

  handleNext = () => {
    this.stopCamera();
    this.setState({ step: 2 });
  };

  handleBack = () => {
    this.setState({ captured: null, step: 1 }, () => {
      this.stream = null;
      this.startCamera();
    });
  };

  handleFormChange = (e) => {
    const { name, value } = e.target;
    this.setState(prev => ({ form: { ...prev.form, [name]: value } }));
  };

  handleRoleChange = (role) => {
    this.setState(prev => ({ form: { ...prev.form, role } }));
  };

  handleSubmit = () => {
    const { form, captured } = this.state;
    this.props.onAdd({ ...form, imagePath: captured || '/images/bablu.jpg' });
  };

  render() {
    const { onClose } = this.props;
    const { step, captured, cameraError, form } = this.state;

    const overlayStyle = {
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.65)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1050, padding: '16px',
    };
    const cardStyle = {
      background: 'var(--bg-card)', borderRadius: '22px',
      boxShadow: '0 28px 80px rgba(0,0,0,0.4)',
      width: '100%', maxWidth: '520px', maxHeight: '92vh',
      overflowY: 'auto', border: '1px solid var(--border)',
    };
    const bodyStyle = { padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: '14px' };

    const btnBase = {
      padding: '9px 18px', borderRadius: '10px', fontSize: '13px',
      fontWeight: 700, cursor: 'pointer', border: 'none',
    };

    return (
      <div style={overlayStyle} onClick={e => e.target === e.currentTarget && onClose()}>
        <div style={cardStyle}>

          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 22px 14px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ background: 'linear-gradient(135deg,#0ea5e9,#6366f1)', borderRadius: '10px', width: '34px', height: '34px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '17px', flexShrink: 0 }}>📸</span>
              <div>
                <h2 style={{ fontSize: '16px', fontWeight: 900, color: 'var(--text-primary)', margin: 0 }}>
                  {step === 1 ? 'Capture Live Face' : 'Member Details'}
                </h2>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)', margin: 0 }}>
                  Step {step} of 2 — {step === 1 ? 'Position your face in frame' : 'Fill in member info'}
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <div style={{ width: step === 1 ? '22px' : '8px', height: '8px', borderRadius: '999px', transition: 'all 0.3s', background: step === 1 ? 'var(--accent)' : 'var(--border)' }} />
              <div style={{ width: step === 2 ? '22px' : '8px', height: '8px', borderRadius: '999px', transition: 'all 0.3s', background: step === 2 ? 'var(--accent)' : 'var(--border)' }} />
              <button onClick={onClose} style={{ marginLeft: '8px', background: 'var(--bg-page)', border: '1px solid var(--border)', borderRadius: '8px', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                <FiX size={14} />
              </button>
            </div>
          </div>

          {/* ── STEP 1: Camera ── */}
          {step === 1 && (
            <div style={bodyStyle}>
              {cameraError && (
                <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.35)', borderRadius: '12px', padding: '12px 16px', color: '#ef4444', fontSize: '13px', lineHeight: 1.5 }}>
                  ⚠️ {cameraError}
                </div>
              )}

              <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', background: '#111' }}>
                {!captured ? (
                  <video
                    ref={this.videoRef}
                    autoPlay
                    playsInline
                    muted
                    style={{ width: '100%', display: 'block', maxHeight: '280px', objectFit: 'cover' }}
                  />
                ) : (
                  <img src={captured} alt="captured" style={{ width: '100%', display: 'block', maxHeight: '280px', objectFit: 'cover' }} />
                )}

                {!captured && (
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none' }}>
                    <div style={{ position: 'absolute', top: '16px', left: '16px', width: '28px', height: '28px', borderTop: '2.5px solid #0ea5e9', borderLeft: '2.5px solid #0ea5e9', borderRadius: '4px 0 0 0' }} />
                    <div style={{ position: 'absolute', top: '16px', right: '16px', width: '28px', height: '28px', borderTop: '2.5px solid #0ea5e9', borderRight: '2.5px solid #0ea5e9', borderRadius: '0 4px 0 0' }} />
                    <div style={{ position: 'absolute', bottom: '16px', left: '16px', width: '28px', height: '28px', borderBottom: '2.5px solid #0ea5e9', borderLeft: '2.5px solid #0ea5e9', borderRadius: '0 0 0 4px' }} />
                    <div style={{ position: 'absolute', bottom: '16px', right: '16px', width: '28px', height: '28px', borderBottom: '2.5px solid #0ea5e9', borderRight: '2.5px solid #0ea5e9', borderRadius: '0 0 4px 0' }} />
                  </div>
                )}

                {captured && (
                  <div style={{ position: 'absolute', bottom: '10px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(34,197,94,0.85)', color: '#fff', borderRadius: '999px', padding: '4px 14px', fontSize: '12px', fontWeight: 700 }}>
                    ✅ Photo captured
                  </div>
                )}
              </div>

              <canvas ref={this.canvasRef} style={{ display: 'none' }} />

              <div style={{ display: 'flex', gap: '10px' }}>
                {!captured ? (
                  <button
                    onClick={this.handleCapture}
                    disabled={!!cameraError}
                    style={{
                      ...btnBase, flex: 1,
                      background: cameraError ? 'var(--border)' : 'linear-gradient(135deg,#0ea5e9,#6366f1)',
                      color: '#fff', fontSize: '14px', padding: '11px',
                      boxShadow: cameraError ? 'none' : '0 4px 16px rgba(14,165,233,0.4)',
                      cursor: cameraError ? 'not-allowed' : 'pointer',
                    }}
                  >
                    <FiCamera style={{ marginRight: '6px', verticalAlign: 'middle' }} size={15} />
                    📸 Capture Photo
                  </button>
                ) : (
                  <>
                    <button onClick={this.handleRetake} style={{ ...btnBase, flex: 1, background: 'var(--bg-page)', border: '1.5px solid var(--border)', color: 'var(--text-secondary)' }}>
                      🔄 Retake
                    </button>
                    <button onClick={this.handleNext} style={{ ...btnBase, flex: 2, background: 'linear-gradient(135deg,#22c55e,#16a34a)', color: '#fff', boxShadow: '0 4px 14px rgba(34,197,94,0.4)' }}>
                      Next → Fill Details
                    </button>
                  </>
                )}
              </div>

              <p style={{ fontSize: '11px', color: 'var(--text-muted)', textAlign: 'center', margin: 0 }}>
                🔒 Camera is only used for the profile photo. Nothing is uploaded.
              </p>
            </div>
          )}

          {/* ── STEP 2: Details Form ── */}
          {step === 2 && (
            <>
              <div style={bodyStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <img
                    src={captured}
                    alt="profile"
                    style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', objectPosition: 'top', flexShrink: 0, border: '3px solid var(--accent)', boxShadow: '0 4px 16px rgba(14,165,233,0.3)' }}
                  />
                  <div>
                    <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 4px' }}>Photo ready ✅</p>
                    <p style={{ fontSize: '11px', color: 'var(--text-muted)', margin: 0 }}>Fill in the member's details below to complete registration.</p>
                  </div>
                </div>

                <div style={{ height: '1px', background: 'var(--border)' }} />

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <Field label="Full Name *" name="name" val={form.name} onChange={this.handleFormChange} />
                  </div>
                  <Field label="Enrollment No. *" name="enrollment_No" val={form.enrollment_No} onChange={this.handleFormChange} />
                  <Field label="Batch" name="batch" val={form.batch} onChange={this.handleFormChange} />
                  <Field label="Department *" name="department" val={form.department} onChange={this.handleFormChange} />
                  <Field label="College" name="college" val={form.college} onChange={this.handleFormChange} />
                  <div style={{ gridColumn: '1 / -1' }}>
                    <Field label="Project Role (optional)" name="projectRole" val={form.projectRole} onChange={this.handleFormChange} />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '8px', letterSpacing: '0.3px' }}>Role</label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {['Student', 'Faculty'].map(r => (
                      <button key={r} type="button"
                        onClick={() => this.handleRoleChange(r)}
                        style={{
                          flex: 1, padding: '10px', borderRadius: '10px', fontSize: '13px',
                          fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s',
                          ...(form.role === r
                            ? { background: r === 'Faculty' ? 'linear-gradient(135deg,#f59e0b,#d97706)' : 'linear-gradient(135deg,#ec4899,#db2777)', color: '#fff', border: 'none', boxShadow: `0 2px 10px ${r === 'Faculty' ? 'rgba(245,158,11,0.4)' : 'rgba(236,72,153,0.4)'}` }
                            : { background: 'var(--bg-page)', border: '1.5px solid var(--border)', color: 'var(--text-primary)' }
                          ),
                        }}
                      >
                        {r === 'Student' ? '🎓' : '👨‍🏫'} {r}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', padding: '14px 22px 20px', borderTop: '1px solid var(--border)' }}>
                <button onClick={this.handleBack} style={{ ...btnBase, background: 'var(--bg-page)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>← Back</button>
                <button onClick={this.handleSubmit} style={{ ...btnBase, background: 'linear-gradient(135deg,#22c55e,#16a34a)', color: '#fff', boxShadow: '0 3px 14px rgba(34,197,94,0.4)', padding: '9px 24px' }}>✅ Add Member</button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }
}




/* ── Role badge ───────────────────────────────── */
const RoleBadge = ({ role }) => (
  <span style={{
    fontSize: '11px', fontWeight: 700, letterSpacing: '0.3px',
    padding: '3px 10px', borderRadius: '999px',
    background: role === 'Faculty'
      ? 'linear-gradient(135deg,#f59e0b,#d97706)'
      : 'linear-gradient(135deg,#ec4899,#db2777)',
    color: '#fff',
  }}>
    {role}
  </span>
);

/* ── Person card ──────────────────────────────── */
const PersonCard = ({ student, onEdit, onDelete, onView }) => (
  <div style={{
    background: 'var(--bg-card)', border: '1px solid var(--border)',
    borderRadius: '18px', padding: '18px 16px',
    display: 'flex', flexDirection: 'column', gap: '12px',
    boxShadow: 'var(--card-shadow)',
    transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s',
  }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = 'translateY(-3px)';
      e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.12)';
      e.currentTarget.style.borderColor = 'var(--accent)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'var(--card-shadow)';
      e.currentTarget.style.borderColor = 'var(--border)';
    }}
  >
    {/* Avatar + Role */}
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <img
        src={student.imagePath}
        alt={student.name}
        onClick={() => onView(student)}
        style={{
          width: '54px', height: '54px', borderRadius: '50%',
          objectFit: 'cover', objectPosition: 'top', flexShrink: 0,
          border: '2px solid var(--border)', cursor: 'pointer',
          transition: 'transform 0.2s, border-color 0.2s',
        }}
        onMouseEnter={e => { e.target.style.transform = 'scale(1.1)'; e.target.style.borderColor = 'var(--accent)'; }}
        onMouseLeave={e => { e.target.style.transform = 'scale(1)'; e.target.style.borderColor = 'var(--border)'; }}
      />
      <div style={{ minWidth: 0 }}>
        <p style={{
          fontSize: '15px', fontWeight: 800, color: 'var(--text-primary)',
          margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>
          {student.name}
        </p>
        <div style={{ marginTop: '4px' }}>
          <RoleBadge role={student.role} />
        </div>
      </div>
    </div>

    {/* Details */}
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <div style={{
        background: 'var(--bg-page)', border: '1px solid var(--border)',
        borderRadius: '8px', padding: '5px 10px',
        fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'monospace',
      }}>
        #{student.enrollment_No}
      </div>
      <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0 }}>
        🏛️ <strong style={{ color: 'var(--text-primary)' }}>{student.department}</strong> · {student.college}
      </p>
      {student.projectRole && student.projectRole !== 'no' && (
        <span style={{
          display: 'inline-block', fontSize: '11px', fontWeight: 700,
          background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
          color: '#fff', padding: '3px 10px', borderRadius: '999px',
          textAlign: 'center', marginTop: '2px',
        }}>
          {student.projectRole}
        </span>
      )}
    </div>

    {/* Action buttons */}
    <div style={{ display: 'flex', gap: '6px', borderTop: '1px solid var(--border)', paddingTop: '12px' }}>
      <button onClick={() => onView(student)} style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: '4px', padding: '7px', borderRadius: '10px', fontSize: '12px',
        fontWeight: 600, cursor: 'pointer', border: '1.5px solid var(--border)',
        background: 'var(--bg-page)', color: 'var(--text-muted)',
        transition: 'background 0.2s',
      }}
        onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card)'}
        onMouseLeave={e => e.currentTarget.style.background = 'var(--bg-page)'}
      >
        <FiEye size={12} /> View
      </button>
      <button onClick={() => onEdit(student)} style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: '4px', padding: '7px', borderRadius: '10px', fontSize: '12px',
        fontWeight: 600, cursor: 'pointer', border: '1.5px solid var(--border)',
        background: 'var(--bg-page)', color: 'var(--accent)',
        transition: 'background 0.2s, border-color 0.2s',
      }}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(14,165,233,0.06)'; e.currentTarget.style.borderColor = 'var(--accent)'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-page)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
      >
        <FiEdit size={12} /> Edit
      </button>
      <button onClick={() => onDelete(student)} style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: '4px', padding: '7px', borderRadius: '10px', fontSize: '12px',
        fontWeight: 600, cursor: 'pointer', border: '1.5px solid rgba(239,68,68,0.3)',
        background: 'rgba(239,68,68,0.06)', color: '#ef4444',
        transition: 'background 0.2s',
      }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.12)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.06)'}
      >
        <FiTrash2 size={12} /> Del
      </button>
    </div>
  </div>
);

/* ── Modal wrapper ────────────────────────────── */
const Modal = ({ title, onClose, onSubmit, submitLabel, submitColor = '#22c55e', children, wide }) => (
  <div style={{
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 1000, padding: '16px',
  }}
    onClick={e => e.target === e.currentTarget && onClose()}
  >
    <div style={{
      background: 'var(--bg-card)', borderRadius: '20px',
      boxShadow: '0 24px 64px rgba(0,0,0,0.3)',
      width: '100%', maxWidth: wide ? '600px' : '440px', maxHeight: '90vh',
      overflowY: 'auto', border: '1px solid var(--border)',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '20px 22px 16px', borderBottom: '1px solid var(--border)',
      }}>
        <h2 style={{ fontSize: '18px', fontWeight: 900, color: 'var(--text-primary)', margin: 0 }}>{title}</h2>
        <button onClick={onClose} style={{
          background: 'var(--bg-page)', border: '1px solid var(--border)',
          borderRadius: '8px', width: '32px', height: '32px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '16px',
        }}>
          <FiX />
        </button>
      </div>
      <div style={{ padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {children}
      </div>
      {onSubmit && (
        <div style={{
          display: 'flex', justifyContent: 'flex-end', gap: '10px',
          padding: '16px 22px 20px', borderTop: '1px solid var(--border)',
        }}>
          <button onClick={onClose} style={{
            padding: '9px 20px', borderRadius: '10px', fontSize: '13px', fontWeight: 600,
            background: 'var(--bg-page)', border: '1px solid var(--border)',
            color: 'var(--text-secondary)', cursor: 'pointer',
          }}>
            Cancel
          </button>
          <button onClick={onSubmit} style={{
            padding: '9px 20px', borderRadius: '10px', fontSize: '13px', fontWeight: 700,
            background: submitColor, color: '#fff', border: 'none', cursor: 'pointer',
            boxShadow: `0 2px 12px ${submitColor}55`,
          }}>
            {submitLabel}
          </button>
        </div>
      )}
    </div>
  </div>
);

/* ── Profile View Modal ───────────────────────── */
const ProfileModal = ({ student, onClose, onEdit }) => (
  <div style={{
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 1000, padding: '16px',
  }}
    onClick={e => e.target === e.currentTarget && onClose()}
  >
    <div style={{
      background: 'var(--bg-card)', borderRadius: '24px',
      boxShadow: '0 32px 80px rgba(0,0,0,0.35)',
      width: '100%', maxWidth: '440px', overflow: 'hidden',
      border: '1px solid var(--border)',
    }}>
      {/* Photo hero */}
      <div style={{ position: 'relative', height: '200px', background: 'var(--gradient-acc)', overflow: 'hidden' }}>
        <img
          src={student.imagePath} alt={student.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', opacity: 0.35 }}
        />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <img
            src={student.imagePath} alt={student.name}
            style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', objectPosition: 'top', border: '4px solid rgba(255,255,255,0.5)', boxShadow: '0 8px 24px rgba(0,0,0,0.3)' }}
          />
        </div>
        <button onClick={onClose} style={{
          position: 'absolute', top: '14px', right: '14px',
          background: 'rgba(0,0,0,0.35)', border: 'none', borderRadius: '50%',
          width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', color: '#fff',
        }}>
          <FiX size={15} />
        </button>
      </div>

      {/* Info */}
      <div style={{ padding: '20px 24px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '22px', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 8px' }}>{student.name}</h2>
          <RoleBadge role={student.role} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {[
            { label: 'Enrollment No.', value: student.enrollment_No, mono: true },
            { label: 'Batch', value: student.batch },
            { label: 'Department', value: student.department },
            { label: 'College', value: student.college },
            { label: 'Project Role', value: student.projectRole && student.projectRole !== 'no' ? student.projectRole : '—' },
          ].map(({ label, value, mono }) => (
            <div key={label} style={{
              background: 'var(--bg-page)', borderRadius: '12px',
              padding: '10px 14px', border: '1px solid var(--border)',
            }}>
              <p style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 3px' }}>{label}</p>
              <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', margin: 0, fontFamily: mono ? 'monospace' : 'inherit' }}>{value || '—'}</p>
            </div>
          ))}
        </div>

        <button onClick={() => { onClose(); onEdit(student); }} style={{
          width: '100%', marginTop: '16px', padding: '11px',
          borderRadius: '12px', border: 'none', cursor: 'pointer',
          background: 'var(--gradient-acc)', color: '#fff',
          fontWeight: 700, fontSize: '14px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
        }}>
          <FiEdit size={14} /> Edit This Profile
        </button>
      </div>
    </div>
  </div>
);

/* ── Department Analytics ─────────────────────── */
const DeptAnalytics = ({ students }) => {
  const [open, setOpen] = useState(false);

  const deptMap = useMemo(() => {
    const m = {};
    students.forEach(s => {
      const d = s.department || 'Unknown';
      if (!m[d]) m[d] = { total: 0, Student: 0, Faculty: 0 };
      m[d].total++;
      m[d][s.role] = (m[d][s.role] || 0) + 1;
    });
    return Object.entries(m).sort((a, b) => b[1].total - a[1].total);
  }, [students]);

  const max = deptMap[0]?.[1].total || 1;

  const DEPT_COLORS = ['#6366f1', '#0ea5e9', '#22c55e', '#f59e0b', '#ec4899', '#14b8a6', '#f97316', '#8b5cf6'];

  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: '20px', overflow: 'hidden', marginTop: '28px',
      boxShadow: 'var(--card-shadow)',
    }}>
      {/* Header — toggles open/close */}
      <button
        onClick={() => setOpen(v => !v)}
        style={{
          width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '18px 22px', background: 'none', border: 'none', cursor: 'pointer',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FiBarChart2 style={{ color: 'var(--accent)', fontSize: '18px' }} />
          <span style={{ fontSize: '15px', fontWeight: 800, color: 'var(--text-primary)' }}>Department Analytics</span>
          <span style={{
            fontSize: '11px', background: 'var(--bg-page)', border: '1px solid var(--border)',
            borderRadius: '999px', padding: '2px 10px', color: 'var(--text-secondary)', fontWeight: 600,
          }}>
            {deptMap.length} departments
          </span>
        </div>
        <FiChevronDown style={{
          color: 'var(--text-muted)', transition: 'transform 0.25s',
          transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
        }} />
      </button>

      {open && (
        <div style={{ padding: '4px 22px 22px' }}>
          {/* Legend */}
          <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
            {[['#ec4899', 'Students'], ['#f59e0b', 'Faculty']].map(([c, l]) => (
              <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: c }} />
                {l}
              </div>
            ))}
          </div>

          {/* Bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {deptMap.map(([dept, counts], idx) => {
              const color = DEPT_COLORS[idx % DEPT_COLORS.length];
              const pct = Math.round((counts.total / max) * 100);
              return (
                <div key={dept}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)' }}>{dept}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', gap: '8px' }}>
                      <span style={{ color: '#ec4899' }}>{counts.Student || 0}S</span>
                      <span style={{ color: '#f59e0b' }}>{counts.Faculty || 0}F</span>
                      <strong style={{ color: 'var(--text-primary)' }}>{counts.total}</strong>
                    </span>
                  </div>
                  <div style={{ height: '8px', background: 'var(--bg-page)', borderRadius: '999px', overflow: 'hidden', border: '1px solid var(--border)' }}>
                    <div style={{
                      height: '100%', width: `${pct}%`,
                      background: color,
                      borderRadius: '999px', transition: 'width 0.6s ease',
                    }} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary row */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '16px', flexWrap: 'wrap' }}>
            {deptMap.slice(0, 3).map(([dept, counts], idx) => (
              <div key={dept} style={{
                flex: '1 1 120px', background: 'var(--bg-page)', border: '1px solid var(--border)',
                borderRadius: '12px', padding: '10px 14px', borderTop: `3px solid ${DEPT_COLORS[idx]}`,
              }}>
                <p style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', margin: '0 0 4px' }}>#{idx + 1}</p>
                <p style={{ fontSize: '13px', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 2px' }}>{dept}</p>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0 }}>{counts.total} members</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* ── Dashboard ────────────────────────────────── */
const Dashboard = () => {
  const { showSuccess, showError, showInfo } = useToast();

  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('studentsData');
    return saved ? JSON.parse(saved) : humanData;
  });

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isFaceAddOpen, setIsFaceAddOpen] = useState(false);
  const [newCandidate, setNewCandidate] = useState(defaultNewCandidate);
  const [viewStudent, setViewStudent] = useState(null);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState(ROLE_ALL);
  const [deptFilter, setDeptFilter] = useState(DEPT_ALL);
  const [sortBy, setSortBy] = useState('default');
  const [sortOpen, setSortOpen] = useState(false);

  const persist = (data) => { setStudents(data); localStorage.setItem('studentsData', JSON.stringify(data)); };

  const handleEdit = (s) => { setCurrentStudent(s); setIsEditOpen(true); };
  const handleDelete = (s) => { persist(students.filter(x => x.enrollment_No !== s.enrollment_No)); showSuccess(`${s.name} deleted.`); };
  const handleSave = () => {
    if (!currentStudent.name.trim()) { showError('Name cannot be empty.'); return; }
    persist(students.map(x => x.enrollment_No === currentStudent.enrollment_No ? currentStudent : x));
    setIsEditOpen(false); showSuccess('Record updated!');
  };
  const handleAdd = () => {
    if (!newCandidate.name.trim() || !newCandidate.enrollment_No.trim()) { showError('Name and Enrollment No. required.'); return; }
    if (students.some(s => s.enrollment_No === newCandidate.enrollment_No)) { showError('Enrollment No. already exists.'); return; }
    persist([...students, newCandidate]);
    setIsAddOpen(false); setNewCandidate(defaultNewCandidate); showSuccess(`${newCandidate.name} added!`);
  };
  const handleFaceAdd = (memberData) => {
    if (!memberData.name.trim() || !memberData.enrollment_No.trim()) { showError('Name and Enrollment No. required.'); return; }
    if (!memberData.department.trim()) { showError('Department is required.'); return; }
    if (students.some(s => s.enrollment_No === memberData.enrollment_No)) { showError('Enrollment No. already exists.'); return; }
    persist([...students, memberData]);
    setIsFaceAddOpen(false); showSuccess(`${memberData.name} added with live face! 📸`);
  };
  const handleReset = () => { localStorage.removeItem('studentsData'); setStudents(humanData); showInfo('Data reset to default.'); };

  /* Export CSV of filtered list */
  const handleExportCSV = () => {
    const rows = [['Name', 'Role', 'Enrollment No.', 'Department', 'College', 'Batch', 'Project Role']];
    filtered.forEach(s => rows.push([s.name, s.role, s.enrollment_No, s.department, s.college, s.batch, s.projectRole]));
    const csv = rows.map(r => r.map(c => `"${c ?? ''}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `dashboard_${new Date().toLocaleDateString('en-IN').replace(/\//g, '-')}.csv`;
    a.click(); URL.revokeObjectURL(url);
    showSuccess('Exported as CSV!');
  };

  /* Unique departments */
  const allDepts = useMemo(() => {
    const s = [...new Set(students.map(x => x.department).filter(Boolean))].sort();
    return [DEPT_ALL, ...s];
  }, [students]);

  /* Filter + Sort */
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    let list = students.filter(s =>
      (s.name.toLowerCase().includes(q) || s.department.toLowerCase().includes(q) || (s.enrollment_No || '').toLowerCase().includes(q)) &&
      (roleFilter === ROLE_ALL || s.role === roleFilter) &&
      (deptFilter === DEPT_ALL || s.department === deptFilter)
    );
    if (sortBy === 'nameAsc') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'nameDesc') list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    if (sortBy === 'dept') list = [...list].sort((a, b) => (a.department || '').localeCompare(b.department || ''));
    if (sortBy === 'role') list = [...list].sort((a, b) => a.role.localeCompare(b.role));
    return list;
  }, [students, search, roleFilter, deptFilter, sortBy]);

  const totalStudents = students.filter(s => s.role === 'Student').length;
  const totalFaculty = students.filter(s => s.role === 'Faculty').length;

  const STAT_CARDS = [
    { icon: <FiUsers />, label: 'Total People', value: students.length, gradient: 'linear-gradient(135deg,#6366f1,#8b5cf6)' },
    { icon: <FiBookOpen />, label: 'Students', value: totalStudents, gradient: 'linear-gradient(135deg,#0ea5e9,#0284c7)' },
    { icon: <FiAward />, label: 'Faculty', value: totalFaculty, gradient: 'linear-gradient(135deg,#ec4899,#f97316)' },
  ];

  const SORT_OPTIONS = [
    { val: 'default', label: 'Default order' },
    { val: 'nameAsc', label: 'Name A → Z' },
    { val: 'nameDesc', label: 'Name Z → A' },
    { val: 'dept', label: 'Department' },
    { val: 'role', label: 'Role' },
  ];
  const sortLabel = SORT_OPTIONS.find(o => o.val === sortBy)?.label ?? 'Sort';

  return (
    <div style={{ background: 'var(--bg-page)', minHeight: '100vh', paddingBottom: '60px' }}>

      {/* ── Hero header ── */}
      <div style={{ background: 'var(--bg-nav)', padding: '44px 24px 36px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.1, background: 'radial-gradient(ellipse at center, #38bdf8 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative' }}>
          <h1 style={{ fontSize: 'clamp(28px,5vw,52px)', fontWeight: 900, color: '#fff', margin: '0 0 6px', lineHeight: 1.1 }}>
            📊 Dashboard
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', margin: 0 }}>
            Manage registered students and faculty · {students.length} profiles
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 20px' }}>

        {/* ── Stat cards ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px', margin: '28px 0', maxWidth: '600px' }}>
          {STAT_CARDS.map((s, i) => (
            <div key={i} style={{ background: s.gradient, borderRadius: '18px', padding: '20px 16px', textAlign: 'center', color: '#fff', boxShadow: '0 6px 24px rgba(0,0,0,0.18)' }}>
              <div style={{ fontSize: '22px', marginBottom: '4px' }}>{s.icon}</div>
              <div style={{ fontSize: '32px', fontWeight: 900, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: '11px', opacity: 0.85, marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* ── Toolbar row 1: Search + Sort + Actions ── */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
          {/* Search */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px', flex: 1,
            minWidth: '220px', maxWidth: '420px',
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: '12px', padding: '9px 14px', boxShadow: 'var(--card-shadow)',
          }}>
            <FiSearch style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            <input
              type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search by name, dept, ID…"
              style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: '13px', color: 'var(--text-primary)' }}
            />
            {search && (
              <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', padding: 0 }}>
                <FiX size={14} />
              </button>
            )}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            {/* Sort dropdown */}
            <div style={{ position: 'relative' }}>
              <button onClick={() => setSortOpen(v => !v)} style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: '8px 14px', borderRadius: '10px', fontSize: '13px', fontWeight: 600,
                cursor: 'pointer', background: 'var(--bg-card)', border: '1px solid var(--border)',
                color: sortBy !== 'default' ? 'var(--accent)' : 'var(--text-secondary)',
              }}>
                ↕ {sortLabel} <FiChevronDown size={12} />
              </button>
              {sortOpen && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 6px)', right: 0, zIndex: 200,
                  background: 'var(--bg-card)', border: '1px solid var(--border)',
                  borderRadius: '12px', overflow: 'hidden', minWidth: '160px',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                }}>
                  {SORT_OPTIONS.map(o => (
                    <button key={o.val} onClick={() => { setSortBy(o.val); setSortOpen(false); }} style={{
                      width: '100%', textAlign: 'left', padding: '10px 14px',
                      background: sortBy === o.val ? 'rgba(14,165,233,0.08)' : 'none',
                      border: 'none', cursor: 'pointer', fontSize: '13px',
                      color: sortBy === o.val ? 'var(--accent)' : 'var(--text-primary)',
                      fontWeight: sortBy === o.val ? 700 : 400,
                    }}>
                      {o.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Role filters */}
            {[ROLE_ALL, 'Student', 'Faculty'].map(r => (
              <button key={r} onClick={() => setRoleFilter(r)} style={{
                padding: '8px 14px', borderRadius: '10px', fontSize: '13px',
                fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
                ...(roleFilter === r
                  ? { background: 'var(--gradient-acc)', color: '#fff', border: 'none', boxShadow: '0 2px 10px rgba(15,76,129,0.3)' }
                  : { background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-primary)' }),
              }}>
                {r}
              </button>
            ))}

            <div style={{ width: '1px', height: '28px', background: 'var(--border)' }} />

            {/* Export CSV */}
            <button onClick={handleExportCSV} style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '8px 14px', borderRadius: '10px', fontSize: '13px', fontWeight: 600,
              cursor: 'pointer', background: 'var(--bg-card)', border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
            }}>
              <FiDownload size={13} /> CSV
            </button>

            {/* Add with Face */}
            <button onClick={() => setIsFaceAddOpen(true)} style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '8px 16px', borderRadius: '10px', fontSize: '13px', fontWeight: 700,
              cursor: 'pointer', border: 'none',
              background: 'linear-gradient(135deg,#0ea5e9,#6366f1)', color: '#fff',
              boxShadow: '0 2px 10px rgba(14,165,233,0.4)',
            }}>
              <FiCamera size={14} /> Face
            </button>

            {/* Add */}
            <button onClick={() => { setNewCandidate(defaultNewCandidate); setIsAddOpen(true); }} style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '8px 16px', borderRadius: '10px', fontSize: '13px', fontWeight: 700,
              cursor: 'pointer', border: 'none',
              background: 'linear-gradient(135deg,#22c55e,#16a34a)', color: '#fff',
              boxShadow: '0 2px 10px rgba(34,197,94,0.35)',
            }}>
              <FiPlus size={15} /> Add
            </button>

            {/* Reset */}
            <button onClick={handleReset} style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '8px 14px', borderRadius: '10px', fontSize: '13px', fontWeight: 600,
              cursor: 'pointer', background: 'var(--bg-card)', border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
            }}>
              <FiRefreshCw size={13} /> Reset
            </button>
          </div>
        </div>

        {/* ── Toolbar row 2: Department chips ── */}
        {allDepts.length > 2 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px', alignItems: 'center' }}>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600, marginRight: '2px' }}>DEPT:</span>
            {allDepts.map(d => (
              <button key={d} onClick={() => setDeptFilter(d)} style={{
                padding: '5px 12px', borderRadius: '999px', fontSize: '12px', fontWeight: 600,
                cursor: 'pointer', transition: 'all 0.2s',
                ...(deptFilter === d
                  ? { background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#fff', border: 'none' }
                  : { background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }),
              }}>
                {d}
              </button>
            ))}
          </div>
        )}

        {/* ── Results count ── */}
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px' }}>
          Showing <strong style={{ color: 'var(--text-primary)' }}>{filtered.length}</strong> of {students.length} records
          {roleFilter !== ROLE_ALL && ` · ${roleFilter}s only`}
          {deptFilter !== DEPT_ALL && ` · ${deptFilter}`}
          {search && ` · "${search}"`}
        </p>

        {/* ── Cards Grid ── */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '64px 0', color: 'var(--text-muted)' }}>
            <FiSearch style={{ fontSize: '48px', marginBottom: '12px', opacity: 0.4 }} />
            <p style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-secondary)' }}>No records found</p>
            <p style={{ fontSize: '13px', marginTop: '4px' }}>Try a different search term or clear filters</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: '16px' }}>
            {filtered.map((student, i) => (
              <PersonCard
                key={student.enrollment_No || i}
                student={student}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onView={setViewStudent}
              />
            ))}
          </div>
        )}

        {/* ── Department Analytics ── */}
        <DeptAnalytics students={students} />
      </div>

      {/* ── Live Face Add Modal ── */}
      {isFaceAddOpen && (
        <LiveFaceCaptureModal
          onClose={() => setIsFaceAddOpen(false)}
          onAdd={handleFaceAdd}
        />
      )}

      {/* ── View Profile Modal ── */}
      {viewStudent && (
        <ProfileModal
          student={viewStudent}
          onClose={() => setViewStudent(null)}
          onEdit={(s) => { setViewStudent(null); handleEdit(s); }}
        />
      )}

      {/* ── Edit Modal ── */}
      {isEditOpen && currentStudent && (
        <Modal
          title="✏️ Edit Record"
          onClose={() => setIsEditOpen(false)}
          onSubmit={handleSave}
          submitLabel="Save Changes"
          submitColor="#22c55e"
        >
          <ImageUploader
            value={currentStudent.imagePath}
            onChange={(val) => setCurrentStudent({ ...currentStudent, imagePath: val })}
          />
          {[
            { label: 'Name', name: 'name', val: currentStudent.name },
            { label: 'Department', name: 'department', val: currentStudent.department },
            { label: 'College', name: 'college', val: currentStudent.college },
            { label: 'Project Role', name: 'projectRole', val: currentStudent.projectRole || '' },
          ].map(f => (
            <Field key={f.name} {...f}
              onChange={e => setCurrentStudent({ ...currentStudent, [e.target.name]: e.target.value })}
            />
          ))}
        </Modal>
      )}

      {/* ── Add Modal ── */}
      {isAddOpen && (
        <Modal
          title="➕ Add Candidate"
          onClose={() => setIsAddOpen(false)}
          onSubmit={handleAdd}
          submitLabel="Add Candidate"
          submitColor="#6366f1"
        >
          <ImageUploader
            value={newCandidate.imagePath}
            onChange={(val) => setNewCandidate({ ...newCandidate, imagePath: val })}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div style={{ gridColumn: '1 / -1' }}>
              <Field label="Full Name *" name="name" val={newCandidate.name}
                onChange={e => setNewCandidate({ ...newCandidate, [e.target.name]: e.target.value })} />
            </div>
            <Field label="Enrollment No. *" name="enrollment_No" val={newCandidate.enrollment_No}
              onChange={e => setNewCandidate({ ...newCandidate, [e.target.name]: e.target.value })} />
            <Field label="Batch" name="batch" val={newCandidate.batch}
              onChange={e => setNewCandidate({ ...newCandidate, [e.target.name]: e.target.value })} />
            <Field label="Department" name="department" val={newCandidate.department}
              onChange={e => setNewCandidate({ ...newCandidate, [e.target.name]: e.target.value })} />
            <Field label="College" name="college" val={newCandidate.college}
              onChange={e => setNewCandidate({ ...newCandidate, [e.target.name]: e.target.value })} />
            <div style={{ gridColumn: '1 / -1' }}>
              <Field label="Project Role (optional)" name="projectRole" val={newCandidate.projectRole}
                onChange={e => setNewCandidate({ ...newCandidate, [e.target.name]: e.target.value })} />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '5px' }}>Role</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['Student', 'Faculty'].map(r => (
                <button key={r} type="button"
                  onClick={() => setNewCandidate({ ...newCandidate, role: r })}
                  style={{
                    flex: 1, padding: '9px', borderRadius: '10px', fontSize: '13px',
                    fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s',
                    ...(newCandidate.role === r
                      ? { background: r === 'Faculty' ? 'linear-gradient(135deg,#f59e0b,#d97706)' : 'linear-gradient(135deg,#ec4899,#db2777)', color: '#fff', border: 'none' }
                      : { background: 'var(--bg-page)', border: '1.5px solid var(--border)', color: 'var(--text-primary)' }
                    ),
                  }}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Dashboard;
