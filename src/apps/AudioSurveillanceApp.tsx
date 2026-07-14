import React, { useState, useEffect, useRef } from 'react';
import { Mic, Activity, RadioTower } from 'lucide-react';

export const AudioSurveillanceApp: React.FC = () => {
  const [isListening, setIsListening] = useState(true);
  const [bars, setBars] = useState<number[]>(Array(40).fill(5));
  const [subtitle, setSubtitle] = useState('');
  
  const SUBTITLES = [
    "Target is moving towards the extraction point...",
    "Understood. Maintain visual contact.",
    "Wait, I think we've been compromised.",
    "Abort! Abort! The perimeter is breached!",
    "Static...",
    "Re-establishing connection on secure channel..."
  ];

  useEffect(() => {
    let subInterval: number;
    let waveInterval: number;

    if (isListening) {
      waveInterval = setInterval(() => {
        setBars(prev => prev.map(() => 5 + Math.random() * 95));
      }, 100);

      let index = 0;
      setSubtitle(SUBTITLES[0]);
      subInterval = setInterval(() => {
        index = (index + 1) % SUBTITLES.length;
        setSubtitle(SUBTITLES[index]);
      }, 3500);

    } else {
      setBars(Array(40).fill(5));
      setSubtitle('');
    }
    
    return () => {
      clearInterval(waveInterval);
      clearInterval(subInterval);
    };
  }, [isListening]);

  return (
    <div style={{ width: '100%', height: '100%', background: 'transparent', color: '#eab308', display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-mono)' }}>
      
      {/* Header */}
      <div style={{ padding: '16px', borderBottom: '1px solid rgba(234,179,8,0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(2,6,23,0.9)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Mic color="#eab308" className={isListening ? "animate-pulse" : ""} />
          <span style={{ fontWeight: 'bold', letterSpacing: 2 }}>SIGINT AUDIO SURVEILLANCE</span>
        </div>
        <div style={{ fontSize: 12, color: isListening ? '#ef4444' : '#64748b', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 6 }}>
          <RadioTower size={14} />
          {isListening ? 'LIVE INTERCEPT [FREQ: 144.2 MHz]' : 'OFFLINE'}
        </div>
      </div>

      <div style={{ flex: 1, padding: 32, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        
        {/* Oscilloscope View */}
        <div style={{ height: 200, border: '1px solid rgba(234,179,8,0.2)', background: 'rgba(234,179,8,0.05)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', position: 'relative' }}>
          
          {/* Horizontal Axis */}
          <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 1, background: 'rgba(234,179,8,0.3)' }} />
          
          {bars.map((height, i) => (
            <div key={i} style={{ width: 6, height: `${height}%`, background: '#eab308', borderRadius: 3, transition: 'height 0.1s ease-out', boxShadow: '0 0 10px rgba(234,179,8,0.5)' }} />
          ))}

        </div>

        {/* Subtitles Area */}
        <div style={{ height: 100, marginTop: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, color: '#fff', textShadow: '0 0 5px rgba(255,255,255,0.5)', fontFamily: 'var(--font-mono)' }}>
          {isListening ? (
            <div style={{ animation: 'fadeIn 0.5s' }}>
              &gt; {subtitle}
            </div>
          ) : (
            <div style={{ color: '#64748b' }}>[ AUDIO STREAM DISCONNECTED ]</div>
          )}
        </div>

        {/* Controls */}
        <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center', gap: 16 }}>
          <button
            onClick={() => setIsListening(!isListening)}
            style={{
              background: isListening ? 'rgba(239,68,68,0.2)' : 'rgba(234,179,8,0.2)',
              border: `1px solid ${isListening ? '#ef4444' : '#eab308'}`,
              color: isListening ? '#ef4444' : '#eab308',
              padding: '10px 24px',
              fontWeight: 'bold',
              cursor: 'pointer',
              letterSpacing: 1
            }}
          >
            {isListening ? 'DISCONNECT' : 'INITIATE INTERCEPT'}
          </button>
        </div>

      </div>
    </div>
  );
};
