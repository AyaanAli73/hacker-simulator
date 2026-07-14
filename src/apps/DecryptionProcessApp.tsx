import React, { useEffect, useState } from 'react';
import { Lock, Unlock, Cpu } from 'lucide-react';
import { ScrambledText } from '../components/ScrambledText';
import { useWindowManager } from '../context/WindowManager';

export const DecryptionProcessApp: React.FC<{ appId?: string }> = ({ appId }) => {
  const { closeWindow } = useWindowManager();
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  
  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 5;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => {
          if (appId) {
            closeWindow(appId);
          }
        }, 1500); // Wait 1.5 seconds before auto-closing
      }
      setProgress(current);
      setLogs(prev => [...prev.slice(-15), `[0x${Math.floor(Math.random()*16777215).toString(16).toUpperCase().padStart(6, '0')}] Brute-forcing SHA-256 block ${Math.floor(current)}%...`]);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: '20px', color: '#06b6d4', fontFamily: 'monospace', height: '100%', display: 'flex', flexDirection: 'column', background: 'transparent' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', borderBottom: '1px solid rgba(6,182,212,0.3)', paddingBottom: '10px' }}>
        {progress < 100 ? <Lock size={24} color="#ef4444" className="spin" /> : <Unlock size={24} color="#10b981" />}
        <span style={{ fontSize: '18px', fontWeight: 'bold', color: progress < 100 ? '#ef4444' : '#10b981' }}>
          {progress < 100 ? 'DECRYPTION IN PROGRESS...' : 'PAYLOAD DECRYPTED'}
        </span>
      </div>
      
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '12px' }}>
        {logs.map((log, i) => (
          <div key={i} style={{ color: i === logs.length - 1 ? '#fff' : '#06b6d4', opacity: (i + 1) / logs.length }}>{log}</div>
        ))}
      </div>
      
      <div style={{ marginTop: '20px' }}>
        <div style={{ marginBottom: '8px', fontSize: '12px', display: 'flex', justifyContent: 'space-between' }}>
          <span>PROCESSING NODE CLUSTER ALPHA</span>
          <span>{Math.floor(progress)}%</span>
        </div>
        <div style={{ width: '100%', height: '10px', background: 'rgba(0,0,0,0.5)', border: '1px solid #06b6d4' }}>
          <div style={{ width: `${progress}%`, height: '100%', background: progress < 100 ? '#06b6d4' : '#10b981', transition: 'width 0.1s linear' }} />
        </div>
      </div>
    </div>
  );
};
