import React, { useState, useEffect, useMemo } from 'react';
import { ShieldAlert, Key } from 'lucide-react';
import { ScrambledText } from './ScrambledText';

const RetinaScan2D = () => (
  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
    <svg width="150" height="150" viewBox="0 0 100 100" className="animate-spin-slow" style={{ transformOrigin: 'center' }}>
      <circle cx="50" cy="50" r="48" fill="none" stroke="#06b6d4" strokeWidth="1" strokeDasharray="2 4" opacity="0.6" />
      <circle cx="50" cy="50" r="38" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="15 5 5 5" />
      <circle cx="50" cy="50" r="28" fill="none" stroke="#ef4444" strokeWidth="1" opacity="0.8">
         <animate attributeName="r" values="28; 30; 28" dur="1.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="50" cy="50" r="10" fill="#06b6d4">
         <animate attributeName="r" values="10; 8; 10" dur="0.8s" repeatCount="indefinite" />
      </circle>
      {/* Target Crosshairs */}
      <line x1="50" y1="0" x2="50" y2="15" stroke="#ef4444" strokeWidth="1" />
      <line x1="50" y1="85" x2="50" y2="100" stroke="#ef4444" strokeWidth="1" />
      <line x1="0" y1="50" x2="15" y2="50" stroke="#ef4444" strokeWidth="1" />
      <line x1="85" y1="50" x2="100" y2="50" stroke="#ef4444" strokeWidth="1" />
    </svg>
    
    {/* Sweeping Laser */}
    <div style={{
      position: 'absolute',
      width: '100%',
      height: '2px',
      background: '#ef4444',
      boxShadow: '0 0 10px #ef4444, 0 0 20px #ef4444',
      animation: 'scan-laser 1.2s ease-in-out infinite alternate'
    }}></div>

    {/* Target Brackets */}
    <div style={{ position: 'absolute', inset: 10, border: '2px solid rgba(239,68,68,0.2)', pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', top: -2, left: -2, width: 15, height: 15, borderTop: '2px solid #ef4444', borderLeft: '2px solid #ef4444' }} />
      <div style={{ position: 'absolute', top: -2, right: -2, width: 15, height: 15, borderTop: '2px solid #ef4444', borderRight: '2px solid #ef4444' }} />
      <div style={{ position: 'absolute', bottom: -2, left: -2, width: 15, height: 15, borderBottom: '2px solid #ef4444', borderLeft: '2px solid #ef4444' }} />
      <div style={{ position: 'absolute', bottom: -2, right: -2, width: 15, height: 15, borderBottom: '2px solid #ef4444', borderRight: '2px solid #ef4444' }} />
    </div>

    <style>{`
      @keyframes scan-laser {
        0% { transform: translateY(-70px); }
        100% { transform: translateY(70px); }
      }
      .animate-spin-slow { animation: spin-login 5s linear infinite; }
      @keyframes spin-login { 100% { transform: rotate(360deg); } }
    `}</style>
  </div>
);

export const LoginScreen: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  // Generate random background text once
  const matrixText = useMemo(() => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-={}[]|;:,.<>?/~ ';
    let text = '';
    for (let i = 0; i < 8000; i++) {
      text += chars[Math.floor(Math.random() * chars.length)];
    }
    return text;
  }, []);

  useEffect(() => {
    if (scanning) {
      let current = 0;
      const interval = setInterval(() => {
        current += Math.random() * 5;
        if (current >= 100) {
          current = 100;
          clearInterval(interval);
        }
        setScanProgress(current);
      }, 50);
      return () => clearInterval(interval);
    }
  }, [scanning]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;
    
    setScanning(true);
    setTimeout(() => {
      if (password === 'admin' || password === 'hacker' || password === 'root') {
        onLogin();
      } else {
        setScanning(false);
        setScanProgress(0);
        setError(true);
        setTimeout(() => setError(false), 2000);
        setPassword('');
      }
    }, 2500);
  };

  return (
    <div className="login-screen">
      <div className="login-bg-glow" />
      <div className="login-bg-matrix">{matrixText}</div>

      <div className={`login-card ${error ? 'error' : ''}`}>
        {scanning ? (
          <>
            <div style={{ width: '100%', height: '180px', marginBottom: '20px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(6,182,212,0.3)', borderRadius: 8 }}>
              <RetinaScan2D />
            </div>
            <div className="login-scanning-title">VERIFYING NEURAL BIOMETRICS</div>
            <div className="login-scanning-sub">RETINAL SCAN IN PROGRESS... {Math.floor(scanProgress)}%</div>
          </>
        ) : (
          <>
            <ShieldAlert size={56} className="login-icon" />
            <div className="login-title">
              <ScrambledText text="RESTRICTED ACCESS" delay={300} duration={1200} />
            </div>
            <div className="login-subtitle">
              <ScrambledText text="AGENT_OS SECURE LOGIN" delay={800} duration={1000} />
            </div>
            
            <form className="login-form" onSubmit={handleSubmit}>
              <div className="login-input-wrap">
                <Key size={16} className="login-input-icon" />
                <input
                  type="password"
                  placeholder="Enter Passkey…"
                  className={`login-input ${error ? 'error' : ''}`}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoFocus
                  autoComplete="off"
                  spellCheck={false}
                />
              </div>
              <div className="login-error-msg">
                {error ? 'ACCESS DENIED' : ''}
              </div>
              <button type="submit" className="login-btn">
                AUTHENTICATE
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
