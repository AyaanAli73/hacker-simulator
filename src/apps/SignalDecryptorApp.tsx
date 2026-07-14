import React, { useState, useEffect } from 'react';
import { KeyRound, Unlock, Lock } from 'lucide-react';

const SECRET_MESSAGE = "OPERATION_BLACKOUT_CONFIRMED";

export const SignalDecryptorApp: React.FC = () => {
  const [decryptedIndices, setDecryptedIndices] = useState<number[]>([]);
  const [displayChars, setDisplayChars] = useState<string[]>(Array(SECRET_MESSAGE.length).fill('00'));
  const [isDecrypting, setIsDecrypting] = useState(false);

  useEffect(() => {
    let interval: number;
    if (isDecrypting) {
      interval = setInterval(() => {
        // Randomly update non-decrypted characters with hex codes
        setDisplayChars(prev => prev.map((char, i) => {
          if (decryptedIndices.includes(i)) return SECRET_MESSAGE[i];
          return Math.floor(Math.random() * 255).toString(16).toUpperCase().padStart(2, '0');
        }));

        // Randomly "solve" a character
        if (Math.random() > 0.8 && decryptedIndices.length < SECRET_MESSAGE.length) {
          setDecryptedIndices(prev => {
            const uncracked = Array.from({length: SECRET_MESSAGE.length}, (_, i) => i).filter(i => !prev.includes(i));
            if (uncracked.length === 0) return prev;
            const toCrack = uncracked[Math.floor(Math.random() * uncracked.length)];
            return [...prev, toCrack];
          });
        }
      }, 50);
    }

    if (decryptedIndices.length === SECRET_MESSAGE.length) {
      setIsDecrypting(false);
      clearInterval(interval!);
    }

    return () => clearInterval(interval);
  }, [isDecrypting, decryptedIndices]);

  const startDecryption = () => {
    setDecryptedIndices([]);
    setIsDecrypting(true);
  };

  const progress = (decryptedIndices.length / SECRET_MESSAGE.length) * 100;

  return (
    <div style={{ width: '100%', height: '100%', background: 'transparent', color: '#10b981', display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-mono)' }}>
      
      {/* Header */}
      <div style={{ padding: '16px', borderBottom: '1px solid rgba(16,185,129,0.3)', display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(2,6,23,0.9)' }}>
        <KeyRound size={24} color={progress === 100 ? "#10b981" : "#ef4444"} />
        <div>
          <div style={{ fontSize: 14, fontWeight: 'bold', letterSpacing: 2 }}>CRYPTOGRAPHIC BRUTE-FORCER</div>
          <div style={{ fontSize: 10, color: '#64748b' }}>Algorithm: AES-256-GCM</div>
        </div>
      </div>

      <div style={{ flex: 1, padding: 32, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        
        {/* The Decryption Grid */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', maxWidth: 600, marginBottom: 40 }}>
          {displayChars.map((char, i) => {
            const isSolved = decryptedIndices.includes(i);
            return (
              <div 
                key={i} 
                style={{
                  width: 40, height: 48,
                  background: isSolved ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                  border: `1px solid ${isSolved ? '#10b981' : 'rgba(239,68,68,0.5)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20, fontWeight: 'bold',
                  color: isSolved ? '#10b981' : '#ef4444',
                  boxShadow: isSolved ? '0 0 10px rgba(16,185,129,0.5)' : 'none',
                  transition: 'all 0.1s'
                }}
              >
                {char}
              </div>
            );
          })}
        </div>

        {/* Controls and Progress */}
        <div style={{ width: '100%', maxWidth: 600 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 12 }}>
            <span style={{ color: '#94a3b8' }}>DECRYPTION STATUS</span>
            <span style={{ color: progress === 100 ? '#10b981' : '#ef4444' }}>{progress.toFixed(0)}%</span>
          </div>
          
          <div style={{ width: '100%', height: 6, background: '#1e293b', borderRadius: 3, overflow: 'hidden', marginBottom: 24 }}>
            <div style={{ width: `${progress}%`, height: '100%', background: progress === 100 ? '#10b981' : '#ef4444', transition: 'width 0.1s' }} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button
              onClick={startDecryption}
              disabled={isDecrypting || progress === 100}
              style={{
                background: 'transparent',
                border: '1px solid #10b981',
                color: '#10b981',
                padding: '12px 32px',
                fontSize: 14,
                fontWeight: 'bold',
                letterSpacing: 2,
                cursor: (isDecrypting || progress === 100) ? 'not-allowed' : 'pointer',
                opacity: (isDecrypting || progress === 100) ? 0.5 : 1,
                display: 'flex', alignItems: 'center', gap: 12
              }}
            >
              {progress === 100 ? <Unlock size={18} /> : <Lock size={18} />}
              {progress === 100 ? 'DECRYPTED' : (isDecrypting ? 'BRUTE-FORCING...' : 'INITIATE DECRYPTION')}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
