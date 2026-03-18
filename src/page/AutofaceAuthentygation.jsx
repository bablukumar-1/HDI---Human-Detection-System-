import React, { useState, useRef, useEffect } from 'react';
import * as faceapi from 'face-api.js';
import persons from '../DataJson/human';
import {
  MdOutlineFaceRetouchingNatural,
} from 'react-icons/md';
import {
  FiCamera, FiUpload, FiCheckCircle, FiXCircle,
  FiRefreshCw, FiInfo,
} from 'react-icons/fi';

/* ── Small UI primitives ───────────────── */
const Card = ({ children, style = {} }) => (
  <div style={{
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: '20px',
    boxShadow: 'var(--card-shadow)',
    padding: '22px',
    ...style,
  }}>
    {children}
  </div>
);

const CardTitle = ({ icon, children }) => (
  <h2 style={{
    display: 'flex', alignItems: 'center', gap: '8px',
    fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)',
    marginBottom: '14px',
  }}>
    <span style={{ color: 'var(--accent)', fontSize: '18px' }}>{icon}</span>
    {children}
  </h2>
);

/* ── Main component ────────────────────── */
const AutoFaceAuth = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [status, setStatus] = useState('idle');
  const [result, setResult] = useState(null);
  const [modelsReady, setModelsReady] = useState(false);
  const [faceMatcher, setFaceMatcher] = useState(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [preview, setPreview] = useState(null);

  /* ── Load models ── */
  useEffect(() => {
    const init = async () => {
      setStatus('loading');
      await Promise.all([
        faceapi.nets.ssdMobilenetv1.loadFromUri('/models'),
        faceapi.nets.faceLandmark68Net.loadFromUri('/models'),
        faceapi.nets.faceRecognitionNet.loadFromUri('/models'),
      ]);
      const descriptors = [];
      for (const p of persons) {
        try {
          const paths = Array.isArray(p.imagePaths) ? p.imagePaths : [p.imagePath];
          const ds = [];
          for (const path of paths) {
            const img = await faceapi.fetchImage(path);
            const det = await faceapi.detectSingleFace(img, new faceapi.SsdMobilenetv1Options())
              .withFaceLandmarks().withFaceDescriptor();
            if (det) ds.push(det.descriptor);
          }
          if (ds.length) descriptors.push(new faceapi.LabeledFaceDescriptors(p.name, ds));
        } catch { /* skip */ }
      }
      if (descriptors.length) setFaceMatcher(new faceapi.FaceMatcher(descriptors, 0.6));
      setModelsReady(true);
      setStatus('idle');
    };
    init();
  }, []);

  /* ── Camera ── */
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) { videoRef.current.srcObject = stream; setCameraOn(true); }
    } catch (e) { console.error(e); }
  };

  const capture = async () => {
    if (!canvasRef.current || !videoRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    ctx.drawImage(videoRef.current, 0, 0);
    setPreview(canvas.toDataURL());
    await runRecognition(canvas);
  };

  /* ── File upload ── */
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    const img = await faceapi.bufferToImage(file);
    await runRecognition(img);
  };

  /* ── Core recognition ── */
  const runRecognition = async (source) => {
    if (!modelsReady || !faceMatcher) return;
    setStatus('loading'); setResult(null);
    try {
      const det = await faceapi
        .detectSingleFace(source, new faceapi.SsdMobilenetv1Options())
        .withFaceLandmarks().withFaceDescriptor();
      if (!det) { setResult({ matched: false, label: 'No face detected' }); setStatus('done'); return; }
      const match = faceMatcher.findBestMatch(det.descriptor);
      if (match.label === 'unknown') {
        setResult({ matched: false, label: 'Unknown Person', distance: match.distance.toFixed(2) });
      } else {
        const person = persons.find(p => p.name === match.label);
        setResult({ matched: true, label: match.label, person, distance: match.distance.toFixed(2) });
      }
    } catch {
      setResult({ matched: false, label: 'Recognition failed' });
    }
    setStatus('done');
  };

  const reset = () => {
    setResult(null); setStatus('idle'); setPreview(null);
    if (canvasRef.current) canvasRef.current.classList.add('hidden');
  };

  const confidence = result?.distance ? Math.round((1 - result.distance) * 100) : null;

  return (
    <div style={{ background: 'var(--bg-page)', minHeight: '100vh', paddingBottom: '60px' }}>

      {/* ── Hero banner ── */}
      <div style={{
        background: 'var(--bg-nav)',
        padding: '48px 24px 40px',
        textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.12,
          background: 'radial-gradient(ellipse at center, #38bdf8 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative' }}>
          <MdOutlineFaceRetouchingNatural style={{ fontSize: '48px', color: '#7dd3fc', marginBottom: '10px' }} />
          <h1 style={{ fontSize: 'clamp(26px,5vw,50px)', fontWeight: 900, color: '#fff', lineHeight: 1.1, marginBottom: '10px' }}>
            Face Authentication
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', maxWidth: '440px', margin: '0 auto 16px', lineHeight: 1.7 }}>
            Verify identity using face recognition — capture a live photo or upload an image to identify registered individuals.
          </p>
          {/* Model status badge */}
          {!modelsReady ? (
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'rgba(251,191,36,0.15)', border: '1px solid rgba(251,191,36,0.4)',
              borderRadius: '999px', padding: '7px 18px',
              fontSize: '13px', fontWeight: 600, color: '#fbbf24',
            }}>
              <span style={{
                width: '14px', height: '14px', border: '2px solid #fbbf24',
                borderTopColor: 'transparent', borderRadius: '50%',
                display: 'inline-block', animation: 'spin 0.8s linear infinite',
              }} />
              Loading AI models…
            </div>
          ) : (
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'rgba(74,222,128,0.15)', border: '1px solid rgba(74,222,128,0.4)',
              borderRadius: '999px', padding: '7px 18px',
              fontSize: '13px', fontWeight: 600, color: '#4ade80',
            }}>
              <FiCheckCircle /> AI Models Ready · {persons.length} Profiles Loaded
            </div>
          )}
        </div>
      </div>

      {/* ── Content ── */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 24px 0' }}>

        {/* Info strip */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: '12px', padding: '12px 16px', marginBottom: '24px',
          boxShadow: 'var(--card-shadow)',
        }}>
          <FiInfo style={{ color: 'var(--accent)', flexShrink: 0 }} />
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>
            Allow camera access or upload a clear front-facing photo for best accuracy.
            The system compares faces against <strong style={{ color: 'var(--text-primary)' }}>{persons.length} registered profiles</strong> using 128-D face embeddings.
          </p>
        </div>

        {/* ── 3-column main grid ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
        }}>

          {/* Upload card */}
          <Card>
            <CardTitle icon={<FiUpload />}>Upload Image</CardTitle>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '14px' }}>
              Upload a clear front-facing photo to identify a person.
            </p>
            <label style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', gap: '8px',
              border: '2px dashed var(--border)', borderRadius: '14px',
              padding: '28px 16px', cursor: 'pointer',
              background: 'var(--bg-page)',
              transition: 'border-color 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
            >
              <FiUpload style={{ fontSize: '28px', color: 'var(--accent)' }} />
              <span style={{ fontSize: '13px', color: 'var(--accent)', fontWeight: 600 }}>
                Click to choose file
              </span>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>JPG, PNG, WEBP</span>
              <input
                type="file" accept="image/*"
                style={{ display: 'none' }}
                onChange={handleFileUpload}
                disabled={!modelsReady}
              />
            </label>

            {/* Preview */}
            {preview && (
              <div style={{ marginTop: '14px', borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border)' }}>
                <img src={preview} alt="Preview" style={{ width: '100%', maxHeight: '180px', objectFit: 'cover' }} />
              </div>
            )}
          </Card>

          {/* Camera card */}
          <Card>
            <CardTitle icon={<FiCamera />}>Live Camera</CardTitle>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '14px' }}>
              Use your webcam to capture and identify a face instantly.
            </p>
            <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border)', background: '#000', minHeight: '160px' }}>
              <video
                ref={videoRef}
                autoPlay playsInline
                style={{ width: '100%', display: 'block', borderRadius: '12px' }}
              />
              <canvas ref={canvasRef} style={{ display: 'none', width: '100%', borderRadius: '12px' }} />
            </div>

            <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
              {!cameraOn ? (
                <button
                  onClick={startCamera}
                  disabled={!modelsReady}
                  style={{
                    flex: 1, padding: '10px', borderRadius: '12px',
                    background: 'var(--gradient-acc)', color: '#fff',
                    fontWeight: 700, fontSize: '13px', border: 'none',
                    cursor: modelsReady ? 'pointer' : 'not-allowed',
                    opacity: modelsReady ? 1 : 0.5,
                    transition: 'opacity 0.2s',
                  }}
                >
                  📷 Start Camera
                </button>
              ) : (
                <button
                  onClick={capture}
                  disabled={!modelsReady || status === 'loading'}
                  style={{
                    flex: 1, padding: '10px', borderRadius: '12px',
                    background: status === 'loading' ? 'var(--bg-page)' : 'var(--gradient-acc)',
                    color: status === 'loading' ? 'var(--text-primary)' : '#fff',
                    fontWeight: 700, fontSize: '13px', border: '1px solid var(--border)',
                    cursor: 'pointer', opacity: status === 'loading' ? 0.7 : 1,
                  }}
                >
                  {status === 'loading' ? '⏳ Analyzing…' : '📸 Capture & Identify'}
                </button>
              )}
              {result && (
                <button
                  onClick={reset}
                  style={{
                    padding: '10px 14px', borderRadius: '12px',
                    background: 'var(--bg-page)', border: '1px solid var(--border)',
                    color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '16px',
                  }}
                  title="Reset"
                >
                  <FiRefreshCw />
                </button>
              )}
            </div>
          </Card>

          {/* Result card */}
          <Card>
            <CardTitle icon="🔍">Recognition Result</CardTitle>

            {/* Loading */}
            {status === 'loading' && (
              <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', gap: '12px', padding: '32px 0',
                color: 'var(--accent)',
              }}>
                <div style={{
                  width: '36px', height: '36px',
                  border: '3px solid var(--border)',
                  borderTopColor: 'var(--accent)',
                  borderRadius: '50%',
                  animation: 'spin 0.8s linear infinite',
                }} />
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  Analysing face…
                </span>
              </div>
            )}

            {/* Empty state */}
            {!result && status !== 'loading' && (
              <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                gap: '10px', padding: '32px 16px', color: 'var(--text-muted)',
                textAlign: 'center',
              }}>
                <MdOutlineFaceRetouchingNatural style={{ fontSize: '40px', opacity: 0.3 }} />
                <p style={{ fontSize: '13px' }}>
                  Results will appear here after capturing or uploading a photo.
                </p>
              </div>
            )}

            {/* Result display */}
            {result && status !== 'loading' && (
              <div style={{
                borderRadius: '14px', overflow: 'hidden',
                border: `1px solid ${result.matched ? 'rgba(74,222,128,0.3)' : 'rgba(248,113,113,0.3)'}`,
                background: result.matched ? 'rgba(74,222,128,0.06)' : 'rgba(248,113,113,0.06)',
              }}>
                {/* Header bar */}
                <div style={{
                  padding: '14px 16px',
                  background: result.matched
                    ? 'linear-gradient(135deg,rgba(74,222,128,0.2),rgba(34,197,94,0.15))'
                    : 'linear-gradient(135deg,rgba(248,113,113,0.2),rgba(239,68,68,0.15))',
                  display: 'flex', alignItems: 'center', gap: '10px',
                }}>
                  {result.matched
                    ? <FiCheckCircle style={{ fontSize: '22px', color: '#22c55e' }} />
                    : <FiXCircle style={{ fontSize: '22px', color: '#ef4444' }} />}
                  <div>
                    <p style={{
                      margin: 0, fontWeight: 800, fontSize: '15px',
                      color: result.matched ? '#22c55e' : '#ef4444',
                    }}>
                      {result.matched ? '✅ Access Granted' : '❌ Access Denied'}
                    </p>
                    {confidence && (
                      <p style={{ margin: 0, fontSize: '11px', color: 'var(--text-muted)' }}>
                        Confidence: {confidence}%
                      </p>
                    )}
                  </div>
                </div>

                {/* Body */}
                <div style={{ padding: '16px', textAlign: 'center' }}>
                  {result.matched && result.person ? (
                    <>
                      <img
                        src={result.person.imagePath}
                        alt={result.label}
                        style={{
                          width: '80px', height: '80px', borderRadius: '50%',
                          objectFit: 'cover', objectPosition: 'top',
                          border: '3px solid rgba(74,222,128,0.5)',
                          marginBottom: '10px',
                        }}
                      />
                      <h3 style={{ fontSize: '17px', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 4px' }}>
                        {result.label}
                      </h3>
                      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '0 0 4px' }}>
                        {result.person.role} · {result.person.department}
                      </p>
                      <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '0 0 8px' }}>
                        {result.person.college}
                      </p>
                      {result.person.projectRole && result.person.projectRole !== 'no' && (
                        <span style={{
                          display: 'inline-block', background: 'var(--gradient-acc)',
                          color: '#fff', fontSize: '11px', fontWeight: 600,
                          padding: '4px 12px', borderRadius: '999px',
                        }}>
                          {result.person.projectRole}
                        </span>
                      )}
                    </>
                  ) : (
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', margin: '8px 0' }}>
                      {result.label}
                      {result.distance && (
                        <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
                          Distance: {result.distance}
                        </span>
                      )}
                    </p>
                  )}
                </div>

                {/* Try again */}
                <div style={{ padding: '0 16px 16px', textAlign: 'center' }}>
                  <button
                    onClick={reset}
                    style={{
                      padding: '8px 20px', borderRadius: '999px',
                      background: 'var(--bg-card)', border: '1px solid var(--border)',
                      color: 'var(--text-secondary)', fontSize: '12px',
                      cursor: 'pointer', fontWeight: 600,
                      transition: 'background 0.2s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-page)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'var(--bg-card)'}
                  >
                    <FiRefreshCw style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                    Try Again
                  </button>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* ── Registered Persons Preview ── */}
        <div style={{ marginTop: '32px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '16px' }}>
            🧑‍💼 Registered Profiles ({persons.length})
          </h2>
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: '10px',
          }}>
            {persons.map((p, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                background: 'var(--bg-card)', border: '1px solid var(--border)',
                borderRadius: '999px', padding: '6px 14px 6px 6px',
                boxShadow: 'var(--card-shadow)',
                transition: 'border-color 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
              >
                <img
                  src={p.imagePath}
                  alt={p.name}
                  style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover', objectPosition: 'top' }}
                />
                <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)' }}>{p.name}</span>
                <span style={{
                  fontSize: '10px', background: p.role === 'Faculty'
                    ? 'linear-gradient(135deg,#f59e0b,#d97706)'
                    : 'linear-gradient(135deg,#6366f1,#8b5cf6)',
                  color: '#fff', padding: '2px 7px', borderRadius: '999px', fontWeight: 600,
                }}>
                  {p.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Animation keyframe for spinner */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default AutoFaceAuth;