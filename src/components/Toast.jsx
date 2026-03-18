import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext(null);

export const useToast = () => useContext(ToastContext);

const ICONS = {
  success: '✅',
  error: '❌',
  info: 'ℹ️',
  warning: '⚠️',
};

const COLORS = {
  success: 'bg-green-500',
  error: 'bg-red-500',
  info: 'bg-blue-500',
  warning: 'bg-yellow-500',
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  }, []);

  const showSuccess = useCallback((msg) => showToast(msg, 'success'), [showToast]);
  const showError   = useCallback((msg) => showToast(msg, 'error'),   [showToast]);
  const showInfo    = useCallback((msg) => showToast(msg, 'info'),     [showToast]);
  const showWarning = useCallback((msg) => showToast(msg, 'warning'),  [showToast]);

  return (
    <ToastContext.Provider value={{ showSuccess, showError, showInfo, showWarning }}>
      {children}

      {/* Toast Container */}
      <div
        style={{
          position: 'fixed',
          top: '80px',
          right: '20px',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          maxWidth: '340px',
          width: '100%',
        }}
      >
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`${COLORS[toast.type]} text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 text-sm font-medium`}
            style={{
              animation: 'slideIn 0.3s ease-out',
            }}
          >
            <span className="text-lg">{ICONS[toast.type]}</span>
            <span>{toast.message}</span>
            <button
              className="ml-auto text-white opacity-70 hover:opacity-100 text-lg leading-none"
              onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes slideIn {
          from { transform: translateX(110%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
      `}</style>
    </ToastContext.Provider>
  );
};
