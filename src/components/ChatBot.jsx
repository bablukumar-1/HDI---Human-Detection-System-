import React, { useState, useRef, useEffect } from 'react';
import { FiMessageCircle, FiX, FiSend, FiCpu } from 'react-icons/fi';
import { MdOutlineFaceRetouchingNatural } from 'react-icons/md';
import ObjectHuman from '../DataJson/human';

/* ══════════════════════════════════════════════════════
   KNOWLEDGE BASE — Human Detection System @ SVSU
══════════════════════════════════════════════════════ */
const KB = [
    /* ── Project Overview ─────────────────────────── */
    {
        keys: ['what is', 'about this', 'what does', 'this project', 'system', 'project', 'human detection'],
        answer: `🤖 **Human Detection System** is an AI-powered application built at **Swami Vivekanand Subharti University (SVSU), Meerut**.

It uses **face-api.js** to:
• Detect and recognize faces in real-time via webcam
• Automate attendance tracking
• Verify identity (authentication)
• Manage an enrolled people database

Built by **Code-Titan** team as a major college project.`,
    },

    /* ── Team ─────────────────────────────────────── */
    {
        keys: ['team', 'developer', 'who made', 'built by', 'creator', 'bablu', 'gyanendra', 'ashima'],
        answer: `👥 **Development Team (Code-Titan)**:

• **Bablu Kumar** — Team Leader & Developer
• **Gyanendra Chaudhary** — Idea & Design Developer
• **Dr. Ashima** — Project Mentor
• **Dr. Tarun Kumar** — Project Mentor

The project is affiliated with the **Faculty of Engineering & Technology, SVSU, Meerut, UP — 250005**.`,
    },

    /* ── Pages / Navigation ───────────────────────── */
    {
        keys: ['pages', 'navigate', 'go to', 'where', 'sections', 'menu', 'links'],
        answer: `🗂️ **Pages available on this website:**

• **Home** (/) — Live face detection via webcam
• **About** (/about) — Project info & team
• **Detection Hub** (/hub) — Overview of all tools
• **Dashboard** (/dashboard) — Manage enrolled people
• **Attendance** (/attendance) — View & export logs
• **Face Auth** (/auth) — Real-time identity verification
• **Sign In / Sign Up** — User accounts

Use the **top navigation bar** to switch between pages.`,
    },

    /* ── Detection Hub ────────────────────────────── */
    {
        keys: ['hub', 'detection hub', 'overview'],
        answer: `🛡️ **Detection Hub** (/hub) is the central launchpad for all AI tools:

• **Dashboard** — Add/edit/delete enrolled people
• **Attendance Report** — View timestamped face logs
• **Face Authentication** — Verify identity in real-time

It also shows a 4-step workflow and quick tips for using the system.`,
    },

    /* ── Dashboard ────────────────────────────────── */
    {
        keys: ['dashboard', 'add person', 'add member', 'manage', 'edit', 'delete', 'enroll', 'candidate'],
        answer: `📊 **Dashboard** (/dashboard) lets you manage all enrolled members:

✅ **Features:**
• View all students & faculty as profile cards
• **Add** new people with photo upload
• **Edit** existing records
• **Delete** records
• **Search** by name, department, or ID
• **Filter** by role (Student / Faculty) or department
• **Sort** by name, role, or department
• **Export CSV** of the current list
• **View Profile** modal with full details
• **Department Analytics** bar chart at the bottom`,
    },

    /* ── Attendance ───────────────────────────────── */
    {
        keys: ['attendance', 'log', 'report', 'entry', 'history', 'timestamp', 'export', 'csv'],
        answer: `📋 **Attendance Report** (/attendance) shows live face-detection logs:

• **Total Entries** — how many times faces were detected
• **Unique People** — distinct recognized individuals
• **Unknown Alerts** — unrecognized faces captured
• **Timestamps** — exact time of each detection
• **Export as CSV** — download the full log
• **Search** by name
• **Refresh** to reload from storage
• **Clear** to wipe the history

Data is stored in your browser's **localStorage**.`,
    },

    /* ── Face Authentication ──────────────────────── */
    {
        keys: ['face auth', 'authentication', 'verify', 'recognition', 'webcam', 'camera', 'real-time', 'identify'],
        answer: `🎥 **Face Authentication** (/auth) provides real-time identity verification:

• Activates your **webcam**
• Uses **face-api.js** neural network models to match faces
• Compares against the enrolled people database
• Shows name + confidence score for recognized faces
• Captures **unknown faces** as alerts
• Logs all detections to the Attendance Report

Grant camera permission when prompted in the browser.`,
    },

    /* ── Technology ───────────────────────────────── */
    {
        keys: ['technology', 'tech stack', 'built with', 'face-api', 'react', 'framework', 'library', 'how does it work'],
        answer: `⚙️ **Technology Stack:**

• **React.js** — Frontend framework
• **face-api.js** — AI face detection & recognition library
• **GSAP** — Animations
• **React Router** — Page navigation
• **Vite** — Build tool
• **CSS Variables** — Theme system (light/dark)
• **localStorage** — Data persistence (no backend server)

The face recognition runs **100% in the browser** using pre-trained neural network models.`,
    },

    /* ── Sign In / Sign Up ────────────────────────── */
    {
        keys: ['sign in', 'sign up', 'login', 'register', 'account', 'password', 'email'],
        answer: `🔐 **Sign In** (/signin) & **Sign Up** (/signup):

• Create an account with **name, email & password**
• Also supports quick sign-in with **Google, GitHub, or Facebook**
• Password strength indicator on the Sign Up form
• Currently stored locally (no backend server)

👉 Click **Sign In** or **Sign Up** in the top navbar.`,
    },

    /* ── Dark Mode / Theme ────────────────────────── */
    {
        keys: ['dark mode', 'light mode', 'theme', 'toggle', 'color', 'appearance'],
        answer: `🌙 **Theme Toggle:**

Click the **floating circular button** at the **bottom-right corner** of any page to switch between **Dark Mode** and **Light Mode**.

The entire site uses CSS variables so every element updates instantly when you switch themes.`,
    },

    /* ── SVSU / University ────────────────────────── */
    {
        keys: ['svsu', 'university', 'college site', 'subharti', 'meerut'],
        answer: `🏫 **Swami Vivekanand Subharti University (SVSU)**
📍 Meerut, Uttar Pradesh — 250005

Faculty of Engineering & Technology
This project was developed as part of the B.Tech major project (2022–2026 batch).`,
    },

    /* ── accuracy ─────────────────────────────────── */
    {
        keys: ['accuracy', 'how accurate', 'wrong', 'mistake', 'confidence', 'fail'],
        answer: `🎯 **Face Recognition Accuracy:**

• face-api.js uses the **SSD MobileNet + FaceNet** models
• Accuracy depends on **lighting**, **camera quality**, and **face angle**
• Best results: good lighting, looking straight at camera
• The system shows a **confidence/distance score** for each match
• Faces too far from any enrolled person are marked as **Unknown**

For best results, enroll photos taken in similar lighting conditions.`,
    },

    /* ── Data / Privacy ───────────────────────────── */
    {
        keys: ['data', 'storage', 'privacy', 'where is', 'saved', 'server', 'upload', 'cloud'],
        answer: `🔒 **Data & Privacy:**

• **All data stays in your browser** — no server, no cloud
• Face images and detection logs are stored in **localStorage**
• No personal data is sent to any external server
• Clearing browser data / localStorage removes everything
• This is an academic project — not for production use`,
    },

    /* ── Help / Features ──────────────────────────── */
    {
        keys: ['help', 'how to', 'guide', 'tutorial', 'start', 'begin', 'use'],
        answer: `📖 **Quick Start Guide:**

1. **Enroll people** → Dashboard → Add Candidate (upload photo + details)
2. **Start detection** → Home page → click "Start Detection"
3. **View attendance** → Attendance page → see who was detected & when
4. **Verify identity** → Face Auth page → real-time recognition
5. **Export data** → Attendance → Export CSV

💡 Tip: The more photos you add per person, the more accurate recognition becomes.`,
    },

    /* ── Greeting ─────────────────────────────────── */
    {
        keys: ['hi', 'hello', 'hey', 'greet', 'good morning', 'good evening'],
        answer: `👋 Hello! I'm the **HDS Assistant** — your guide to the Human Detection System.

I can answer questions about:
• 🎥 Face Recognition & Attendance
• 📊 Dashboard & member management
• ⚙️ Technology & how it works
• 🏫 The SVSU project & team

What would you like to know?`,
    },

    /* ── Bye ──────────────────────────────────────── */
    {
        keys: ['bye', 'goodbye', 'thanks', 'thank you', 'ok thanks', 'got it', 'that\'s all'],
        answer: `😊 You're welcome! Feel free to come back anytime if you have more questions.

Good luck with the Human Detection System project! 🚀`,
    },
];

function normalize(text = '') {
    return String(text)
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function formatPerson(person) {
    return `• **${person.name}**\n  - Role: ${person.role || 'N/A'}\n  - Department: ${person.department || 'N/A'}\n  - Enrollment: ${person.enrollment_No || 'N/A'}`;
}

function findDynamicAnswer(input) {
    const q = normalize(input);
    const people = Array.isArray(ObjectHuman) ? ObjectHuman : [];
    if (!q || people.length === 0) return null;

    // Leader/mentor style questions.
    if (/(leader|project leader|team leader|who is leader|mentor|project mentor)/.test(q)) {
        const leaders = people.filter((p) => normalize(p.projectRole).includes('leader'));
        const mentors = people.filter((p) => normalize(p.projectRole).includes('mentor'));
        const rows = [...leaders, ...mentors];
        if (rows.length > 0) {
            return `👤 **Project leadership details:**\n\n${rows.map(formatPerson).join('\n\n')}`;
        }
    }

    // Enrollment based lookup.
    const enrollmentMatch = q.match(/\d{6,}/);
    if (enrollmentMatch) {
        const enrollment = enrollmentMatch[0];
        const found = people.find((p) => String(p.enrollment_No || '').includes(enrollment));
        if (found) {
            return `🔎 **Enrollment match found:**\n\n${formatPerson(found)}\n\n- Project Role: ${found.projectRole || 'N/A'}`;
        }
        return `⚠️ I could not find any user with enrollment number **${enrollment}**.`;
    }

    // Name-based lookup from query.
    const byName = people.find((p) => {
        const n = normalize(p.name);
        if (!n) return false;
        const tokens = n.split(' ').filter((part) => part && part.length > 2);
        const tokenHit = tokens.some((part) => q.includes(part));
        return q.includes(n) || n.split(' ').every((part) => part && q.includes(part)) || tokenHit;
    });
    if (byName) {
        return `🧾 **User details:**\n\n${formatPerson(byName)}\n\n- Project Role: ${byName.projectRole || 'N/A'}\n- College: ${byName.college || 'N/A'}`;
    }

    // Department based lookup.
    const deptTrigger = /(department|dept|from|in)\s+([a-z.& ]{2,15})/;
    const deptMatch = q.match(deptTrigger);
    if (deptMatch) {
        const deptRaw = deptMatch[2].trim();
        const dept = deptRaw.replace(/\b(students?|faculty|people|members?)\b/g, '').trim();
        const foundByDept = people.filter((p) => normalize(p.department) === normalize(dept));
        if (foundByDept.length > 0) {
            const preview = foundByDept.slice(0, 5).map((p) => `• ${p.name} (${p.enrollment_No || 'N/A'})`).join('\n');
            const more = foundByDept.length > 5 ? `\n…and ${foundByDept.length - 5} more.` : '';
            return `🏢 **Department: ${foundByDept[0].department}**\nTotal members: **${foundByDept.length}**\n\n${preview}${more}`;
        }
        return `⚠️ I could not find any users in department **${deptRaw}**.`;
    }

    return null;
}

/* ── Smart matcher ─────────────────────────────── */
function findAnswer(input) {
    const q = input.toLowerCase().trim();
    const dynamic = findDynamicAnswer(q);
    if (dynamic) return dynamic;

    let best = null;
    let bestScore = 0;

    for (const item of KB) {
        let score = 0;
        for (const kw of item.keys) {
            if (q.includes(kw)) score += kw.length; // longer match = higher score
        }
        if (score > bestScore) { bestScore = score; best = item; }
    }

    if (best && bestScore > 0) return best.answer;
    return `🤔 I'm not sure about that specific topic. Try asking about:

• **Dashboard** — managing members
• **Attendance** — viewing logs
• **Face Authentication** — real-time detection
• **Team** — who built this
• **Technology** — how it works

Or type **"help"** for a quick start guide.`;
}

/* ── Markdown-lite renderer ─────────────────────── */
function renderText(text) {
    const lines = text.split('\n');
    return lines.map((line, i) => {
        // Bold: **text**
        const parts = line.split(/(\*\*[^*]+\*\*)/g).map((p, j) =>
            p.startsWith('**') && p.endsWith('**')
                ? <strong key={j}>{p.slice(2, -2)}</strong>
                : p
        );
        return <span key={i}>{parts}<br /></span>;
    });
}

/* ── Quick questions ────────────────────────────── */
const QUICK = [
    'What is this system?',
    'How does face recognition work?',
    'How to add a member?',
    'How to view attendance?',
    'Who built this?',
];

/* ══════════════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════════════ */
const ChatBot = () => {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            from: 'bot',
            text: `👋 Hi! I'm **HDS Assistant** — I know everything about this Human Detection System.\n\nAsk me anything, or tap a quick question below! 🤖`,
        }
    ]);
    const [input, setInput] = useState('');
    const [typing, setTyping] = useState(false);
    const [unread, setUnread] = useState(0);
    const endRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        if (open) { endRef.current?.scrollIntoView({ behavior: 'smooth' }); setUnread(0); }
    }, [messages, open]);

    useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);

    const send = (text) => {
        const q = (text || input).trim();
        if (!q) return;
        setInput('');
        setMessages(m => [...m, { from: 'user', text: q }]);
        setTyping(true);
        setTimeout(() => {
            const answer = findAnswer(q);
            setMessages(m => [...m, { from: 'bot', text: answer }]);
            setTyping(false);
            if (!open) setUnread(n => n + 1);
        }, 700 + Math.random() * 500);
    };

    const handleKey = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };

    return (
        <>
            {/* ── Floating bubble ── */}
            <button
                onClick={() => setOpen(v => !v)}
                title="Ask HDS Assistant"
                style={{
                    position: 'fixed', bottom: '28px', left: '24px', zIndex: 9998,
                    width: '56px', height: '56px', borderRadius: '50%',
                    background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
                    border: '2px solid rgba(255,255,255,0.25)',
                    boxShadow: open ? '0 4px 20px rgba(99,102,241,0.5)' : '0 4px 24px rgba(99,102,241,0.45)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', transition: 'all 0.3s ease',
                    color: '#fff', fontSize: '22px',
                    transform: open ? 'scale(0.92)' : 'scale(1)',
                }}
            >
                {open ? <FiX size={22} /> : <FiMessageCircle size={22} />}
                {!open && unread > 0 && (
                    <span style={{
                        position: 'absolute', top: '-4px', right: '-4px',
                        background: '#ef4444', color: '#fff',
                        borderRadius: '50%', width: '18px', height: '18px',
                        fontSize: '10px', fontWeight: 900,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        border: '2px solid var(--bg-page)',
                    }}>
                        {unread}
                    </span>
                )}
            </button>

            {/* ── Chat window ── */}
            {open && (
                <div style={{
                    position: 'fixed', bottom: '96px', left: '24px', zIndex: 9997,
                    width: 'min(360px, calc(100vw - 48px))',
                    background: 'var(--bg-card)', border: '1px solid var(--border)',
                    borderRadius: '20px', overflow: 'hidden',
                    boxShadow: '0 24px 64px rgba(0,0,0,0.25)',
                    display: 'flex', flexDirection: 'column',
                    animation: 'slideUp 0.25s ease',
                }}>
                    <style>{`@keyframes slideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }`}</style>

                    {/* Header */}
                    <div style={{
                        background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
                        padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '10px',
                    }}>
                        <div style={{
                            width: '36px', height: '36px', borderRadius: '50%',
                            background: 'rgba(255,255,255,0.2)', display: 'flex',
                            alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                        }}>
                            <MdOutlineFaceRetouchingNatural size={20} color="#fff" />
                        </div>
                        <div>
                            <p style={{ margin: 0, fontWeight: 800, fontSize: '14px', color: '#fff' }}>HDS Assistant</p>
                            <p style={{ margin: 0, fontSize: '11px', color: 'rgba(255,255,255,0.75)' }}>
                                <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80', marginRight: '4px', verticalAlign: 'middle' }} />
                                Always online
                            </p>
                        </div>
                        <button onClick={() => setOpen(false)} style={{
                            marginLeft: 'auto', background: 'rgba(255,255,255,0.15)', border: 'none',
                            borderRadius: '8px', width: '28px', height: '28px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer', color: '#fff',
                        }}>
                            <FiX size={14} />
                        </button>
                    </div>

                    {/* Messages */}
                    <div style={{
                        flex: 1, overflowY: 'auto', padding: '14px 12px',
                        display: 'flex', flexDirection: 'column', gap: '10px',
                        maxHeight: '340px', minHeight: '200px',
                    }}>
                        {messages.map((msg, i) => (
                            <div key={i} style={{
                                display: 'flex', justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start',
                                gap: '8px', alignItems: 'flex-end',
                            }}>
                                {msg.from === 'bot' && (
                                    <div style={{ width: '26px', height: '26px', borderRadius: '50%', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <FiCpu size={13} color="#fff" />
                                    </div>
                                )}
                                <div style={{
                                    maxWidth: '82%', padding: '10px 13px', borderRadius: msg.from === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                                    background: msg.from === 'user' ? 'linear-gradient(135deg,#6366f1,#8b5cf6)' : 'var(--bg-page)',
                                    color: msg.from === 'user' ? '#fff' : 'var(--text-primary)',
                                    fontSize: '13px', lineHeight: 1.55,
                                    border: msg.from === 'bot' ? '1px solid var(--border)' : 'none',
                                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                                }}>
                                    {renderText(msg.text)}
                                </div>
                            </div>
                        ))}

                        {/* Typing indicator */}
                        {typing && (
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end' }}>
                                <div style={{ width: '26px', height: '26px', borderRadius: '50%', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <FiCpu size={13} color="#fff" />
                                </div>
                                <div style={{
                                    background: 'var(--bg-page)', border: '1px solid var(--border)',
                                    borderRadius: '16px 16px 16px 4px', padding: '12px 16px',
                                    display: 'flex', gap: '4px', alignItems: 'center',
                                }}>
                                    {[0, 1, 2].map(j => (
                                        <span key={j} style={{
                                            display: 'inline-block', width: '7px', height: '7px', borderRadius: '50%',
                                            background: 'var(--accent)', opacity: 0.7,
                                            animation: `bounce 1s ease-in-out ${j * 0.15}s infinite`,
                                        }} />
                                    ))}
                                    <style>{`@keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }`}</style>
                                </div>
                            </div>
                        )}
                        <div ref={endRef} />
                    </div>

                    {/* Quick questions */}
                    <div style={{
                        padding: '6px 12px 4px', overflowX: 'auto',
                        display: 'flex', gap: '6px', borderTop: '1px solid var(--border)',
                        scrollbarWidth: 'none',
                    }}>
                        {QUICK.map((q, i) => (
                            <button key={i} onClick={() => send(q)} style={{
                                flexShrink: 0, padding: '5px 11px', borderRadius: '999px',
                                fontSize: '11px', fontWeight: 600, cursor: 'pointer',
                                background: 'var(--bg-page)', border: '1px solid var(--border)',
                                color: 'var(--accent)', whiteSpace: 'nowrap',
                                transition: 'background 0.2s',
                            }}
                                onMouseEnter={e => e.currentTarget.style.background = 'rgba(99,102,241,0.08)'}
                                onMouseLeave={e => e.currentTarget.style.background = 'var(--bg-page)'}
                            >
                                {q}
                            </button>
                        ))}
                    </div>

                    {/* Input */}
                    <div style={{
                        display: 'flex', gap: '8px', padding: '10px 12px',
                        borderTop: '1px solid var(--border)',
                    }}>
                        <input
                            ref={inputRef} value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={handleKey}
                            placeholder="Ask me anything…"
                            style={{
                                flex: 1, padding: '9px 13px', borderRadius: '12px', fontSize: '13px',
                                background: 'var(--bg-page)', border: '1.5px solid var(--border)',
                                color: 'var(--text-primary)', outline: 'none',
                                transition: 'border-color 0.2s',
                            }}
                            onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                            onBlur={e => e.target.style.borderColor = 'var(--border)'}
                        />
                        <button onClick={() => send()} disabled={!input.trim()} style={{
                            width: '38px', height: '38px', borderRadius: '12px', border: 'none',
                            background: input.trim() ? 'linear-gradient(135deg,#6366f1,#8b5cf6)' : 'var(--bg-page)',
                            color: input.trim() ? '#fff' : 'var(--text-muted)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: input.trim() ? 'pointer' : 'default',
                            transition: 'all 0.2s', border: '1px solid var(--border)',
                            flexShrink: 0,
                        }}>
                            <FiSend size={15} />
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default ChatBot;
