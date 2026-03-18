import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Nabvar";
import Home from "./page/Home";
import About from "./page/About";
import Dashboard from "./page/Dashboard";
import AutoFaceAuth from "./page/AutofaceAuthentygation";
import DetectionHub from "./page/DetectionHub";
import Footer from "./components/Footer";
import SignIn from "./components/Sigin";
import SignUp from "./components/Signup";
import Attendance from "./page/Attendance";
import NotFound from "./page/NotFound";
import ScrollToTop from "./components/ScrollToTop";
import { ToastProvider } from "./components/Toast";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { FiSun, FiMoon } from "react-icons/fi";
import ChatBot from "./components/ChatBot";

/* ── Floating dark-mode toggle (always visible on every page) ── */
const FloatingThemeToggle = () => {
  const { darkMode, toggleDarkMode } = useTheme();
  return (
    <button
      onClick={toggleDarkMode}
      title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      style={{
        position: "fixed",
        bottom: "28px",
        right: "24px",
        zIndex: 9999,
        width: "52px",
        height: "52px",
        borderRadius: "50%",
        background: darkMode
          ? "linear-gradient(135deg, #0ea5e9, #06b6d4)"
          : "linear-gradient(135deg, #0f4c81, #0d8ea4)",
        border: "2px solid rgba(255,255,255,0.25)",
        boxShadow: darkMode
          ? "0 4px 24px rgba(14,165,233,0.45)"
          : "0 4px 24px rgba(15,76,129,0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        transition: "all 0.3s ease",
        color: "#fff",
        fontSize: "22px",
      }}
    >
      {darkMode ? <FiSun /> : <FiMoon />}
    </button>
  );
};

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Router>
          <ScrollToTop />
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/auth" element={<AutoFaceAuth />} />
            <Route path="/hub" element={<DetectionHub />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            {/* legacy aliases */}
            <Route path="/About" element={<About />} />
            <Route path="/Dashboard" element={<Dashboard />} />
            <Route path="/AutofaceAuthentygation" element={<AutoFaceAuth />} />
            <Route path="/sigin" element={<SignIn />} />
            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
          <FloatingThemeToggle />
          <ChatBot />
        </Router>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;