import React from "react";
import { Link } from "react-router-dom";
import logo from "../../public/images/logo.png";
import {
  FaInstagram, FaFacebook, FaTwitter, FaGithub, FaLinkedin
} from "react-icons/fa";
import {
  FiMail, FiMapPin, FiExternalLink
} from "react-icons/fi";
import ObjectHuman from "../DataJson/human";

const SOCIAL = [
  { icon: <FaInstagram />, label: "Instagram", href: "https://www.instagram.com/ji_sarkar_ji_/", color: "#e1306c" },
  { icon: <FaFacebook />, label: "Facebook", href: "https://www.facebook.com/profile.php?id=100067181717204", color: "#1877f2" },
  { icon: <FaTwitter />, label: "Twitter", href: "https://x.com/sarkar36210", color: "#1da1f2" },
  { icon: <FaLinkedin />, label: "LinkedIn", href: "https://www.linkedin.com/in/bablu-kumar-5a48b7282/", color: "#0077b5" },
  { icon: <FaGithub />, label: "GitHub", href: "https://github.com/bablukumar-1", color: "#fff" },
];

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/attendance", label: "Attendance" },
  { to: "/auth", label: "Face Auth" },
];

const Footer = () => {
  return (
    <footer style={{ background: "var(--bg-footer)", color: "#fff" }}>

      {/* ── Top decorative border ── */}
      <div style={{ height: "3px", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)" }} />

      {/* ── Main grid ── */}
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "48px 24px 32px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "40px",
      }}>

        {/* Column 1 — Brand */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
            <img src={logo} alt="logo" style={{ height: "44px", width: "44px", borderRadius: "50%", border: "2px solid rgba(255,255,255,0.3)" }} />
            <span style={{ fontSize: "20px", fontWeight: 800, letterSpacing: "-0.5px" }}>Code-Titan</span>
          </div>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.65)", lineHeight: "1.7", marginBottom: "16px" }}>
            Human Detection System — AI-powered face recognition for real-time attendance and visitor identification at SVSU.
          </p>

          {/* Developer list */}
          <p style={{ fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.45)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "10px" }}>
            Developed by
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {ObjectHuman.slice(0, 3).map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <img src={item.imagePath} alt={item.name}
                  style={{ height: "26px", width: "26px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.2)", objectFit: "cover" }} />
                <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.8)" }}>
                  <span style={{ color: "#7dd3fc", fontWeight: 600 }}>{item.projectRole}</span>
                  {" — "}{item.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Column 2 — Navigation */}
        <div>
          <p style={{ fontSize: "13px", fontWeight: 700, color: "rgba(255,255,255,0.45)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "16px" }}>
            Navigation
          </p>
          <nav style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {NAV_LINKS.map(link => (
              <Link key={link.to} to={link.to} style={{
                color: "rgba(255,255,255,0.75)",
                textDecoration: "none",
                fontSize: "14px",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                transition: "color 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.color = "#7dd3fc"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.75)"}
              >
                <FiExternalLink style={{ fontSize: "12px", opacity: 0.5 }} />
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Column 3 — Social */}
        <div>
          <p style={{ fontSize: "13px", fontWeight: 700, color: "rgba(255,255,255,0.45)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "16px" }}>
            Follow Us
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {SOCIAL.map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none", color: "rgba(255,255,255,0.75)", fontSize: "14px", transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = s.color}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.75)"}
              >
                <span style={{ fontSize: "18px", color: s.color }}>{s.icon}</span>
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Column 4 — Project Details */}
        <div>
          <p style={{ fontSize: "13px", fontWeight: 700, color: "rgba(255,255,255,0.45)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "16px" }}>
            Project Details
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "13px", color: "rgba(255,255,255,0.7)" }}>
            <p style={{ fontWeight: 600, color: "#fff" }}>Human Detection & Counting System</p>
            <p>Powered by face-api.js (AI)</p>
            <p>Open-source · SVSU · 2025</p>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "6px", marginTop: "4px" }}>
              <FiMapPin style={{ marginTop: "2px", flexShrink: 0, color: "#7dd3fc" }} />
              <p>Faculty of Engineering & Technology,<br />Swami Vivekanand Subharti University,<br />Meerut, Uttar Pradesh - 250005</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <FiMail style={{ color: "#7dd3fc" }} />
              <a href="https://www.linkedin.com/in/bablu-kumar-5a48b7282/" target="_blank" rel="noopener noreferrer"
                style={{ color: "#7dd3fc", textDecoration: "none" }}>
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Divider ── */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", maxWidth: "1200px", margin: "0 auto" }} />

      {/* ── Bottom bar ── */}
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "16px 24px",
        display: "flex",
        flexWrap: "wrap",
        gap: "8px",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.45)" }}>
          © 2025 <span style={{ color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>Code-Titan</span>. All rights reserved.
        </p>
        <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.45)" }}>
          Built with Code-Titan at{" "}
          <span style={{ color: "#7dd3fc" }}>SVSU, Meerut</span>
        </p>
      </div>

    </footer>
  );
};

export default Footer;
