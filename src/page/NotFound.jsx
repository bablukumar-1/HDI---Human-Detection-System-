import React from 'react';
import { Link } from 'react-router-dom';
import { FiHome, FiAlertTriangle } from 'react-icons/fi';

const NotFound = () => {
    return (
        <div
            className="min-h-screen flex flex-col items-center justify-center text-center px-6"
            style={{ background: 'var(--bg-section)' }}
        >
            {/* Glitch 404 */}
            <div className="relative select-none mb-6">
                <h1
                    className="text-[120px] md:text-[180px] font-black text-transparent"
                    style={{
                        WebkitTextStroke: '2px var(--accent)',
                        textShadow: '4px 4px 0 var(--accent-glow), -4px -4px 0 var(--accent-glow)',
                        animation: 'pulse 2s ease-in-out infinite',
                        color: 'transparent',
                    }}
                >
                    404
                </h1>
            </div>

            <FiAlertTriangle className="text-yellow-400 text-6xl mb-4" style={{ animation: 'bounce 1.5s infinite' }} />

            <h2 className="text-2xl md:text-4xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
                Page Not Found
            </h2>
            <p className="text-base md:text-lg max-w-md mb-8" style={{ color: 'var(--text-secondary)' }}>
                The page you're looking for doesn't exist or has been moved. Let's get you back to safety.
            </p>

            <Link
                to="/"
                className="flex items-center gap-2 px-8 py-3 rounded-full text-white font-semibold text-lg shadow-lg transition-all duration-300 hover:scale-105"
                style={{ background: 'var(--gradient-acc)' }}
            >
                <FiHome /> Go Back Home
            </Link>

            <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `}</style>
        </div>
    );
};

export default NotFound;
