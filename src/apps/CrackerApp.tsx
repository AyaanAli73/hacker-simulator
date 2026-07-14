import React, { useState, useEffect } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';

export const CrackerApp: React.FC = () => {
  const [target, setTarget] = useState('admin@nexus.core');
  const [cracking, setCracking] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentHash, setCurrentHash] = useState('');
  const [password, setPassword] = useState<string | null>(null);

  useEffect(() => {
    if (!cracking) return;
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { setCracking(false); setPassword('alpha_omega_99'); return 100; }
        return p + 0.5;
      });
      let hash = '';
      for (let i = 0; i < 64; i++) hash += CHARS[Math.floor(Math.random() * CHARS.length)];
      setCurrentHash(hash);
    }, 50);
    return () => clearInterval(interval);
  }, [cracking]);

  const startCrack = () => {
    if (cracking) return;
    setCracking(true); setProgress(0); setPassword(null);
  };

  return (
    <div className="cracker-app">
      <div className="cracker-card">
        <div className="cracker-title">BRUTE FORCE PROTOCOL</div>
        <label className="cracker-label">TARGET IDENTIFIER:</label>
        <input
          type="text"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          disabled={cracking}
          className="cracker-input"
        />
        <label className="cracker-label">CURRENT HASH ATTEMPT:</label>
        <div className="cracker-hash-box">
          {currentHash || 'AWAITING INITIALIZATION…'}
        </div>
        <div className="cracker-progress-wrap">
          <div className="cracker-progress-fill" style={{ width: `${progress}%` }} />
          <div className="cracker-progress-text">{progress.toFixed(1)}%</div>
        </div>
        {password && (
          <div className="cracker-result">
            <div className="cracker-result-label">MATCH FOUND</div>
            <div className="cracker-result-value">{password}</div>
          </div>
        )}
        <button onClick={startCrack} disabled={cracking} className="cracker-btn">
          {cracking ? 'CRACKING…' : 'INITIATE SEQUENCE'}
        </button>
      </div>
    </div>
  );
};
