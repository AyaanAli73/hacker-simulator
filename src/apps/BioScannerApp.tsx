import React, { useState, useEffect } from 'react';
import { Fingerprint, Scan, ShieldAlert, Target, Activity } from 'lucide-react';

export const BioScannerApp: React.FC = () => {
  const [scanState, setScanState] = useState<'IDLE' | 'SCANNING' | 'MATCH_FOUND'>('IDLE');
  const [matchPercent, setMatchPercent] = useState(0);
  const [radarAngle, setRadarAngle] = useState(0);

  useEffect(() => {
    let animationFrame: number;
    if (scanState === 'SCANNING') {
      const animateRadar = () => {
        setRadarAngle(prev => (prev + 3) % 360);
        animationFrame = requestAnimationFrame(animateRadar);
      };
      animateRadar();

      let current = 0;
      const interval = setInterval(() => {
        current += Math.random() * 2;
        if (current >= 99.9) {
          current = 99.9;
          clearInterval(interval);
          setScanState('MATCH_FOUND');
        }
        setMatchPercent(current);
      }, 40);
      
      return () => {
        cancelAnimationFrame(animationFrame);
        clearInterval(interval);
      };
    }
  }, [scanState]);

  const startScan = () => {
    setScanState('SCANNING');
    setMatchPercent(0);
  };

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', background: 'transparent', color: '#fff', fontFamily: 'var(--font-mono)' }}>
      {/* 2D Scanner Viewport */}
      <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        
        {/* Background Grid */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: 'linear-gradient(rgba(6,182,212,1) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,1) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        {/* Circular Radar Background */}
        <div style={{ position: 'relative', width: '300px', height: '300px', borderRadius: '50%', border: '1px solid rgba(6,182,212,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 50px rgba(6,182,212,0.1) inset' }}>
          <div style={{ width: '200px', height: '200px', borderRadius: '50%', border: '1px dashed rgba(6,182,212,0.2)' }}></div>
          <div style={{ position: 'absolute', width: '100px', height: '100px', borderRadius: '50%', border: '1px solid rgba(6,182,212,0.1)' }}></div>
          
          {/* Target Icon in Center */}
          <Target size={150} color={scanState === 'MATCH_FOUND' ? '#ef4444' : '#06b6d4'} opacity={0.2} style={{ position: 'absolute' }} />
          
          {/* Fingerprint Vector */}
          <Fingerprint 
            size={120} 
            color={scanState === 'MATCH_FOUND' ? '#ef4444' : '#10b981'} 
            style={{ 
              position: 'absolute', 
              opacity: scanState === 'IDLE' ? 0.3 : 0.8,
              filter: scanState === 'SCANNING' ? 'drop-shadow(0 0 10px rgba(16,185,129,0.8))' : 'none'
            }} 
          />

          {/* Radar Sweep Animation */}
          {scanState === 'SCANNING' && (
            <div 
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '150px',
                height: '150px',
                background: 'conic-gradient(from 0deg, transparent 70%, rgba(6,182,212,0.5) 100%)',
                transformOrigin: '0 0',
                transform: `rotate(${radarAngle}deg)`,
                borderRight: '2px solid #06b6d4',
                borderRadius: '0 100% 0 0',
                pointerEvents: 'none'
              }}
            />
          )}

          {/* Glitch Overlay for Match */}
          {scanState === 'MATCH_FOUND' && (
            <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '2px solid #ef4444', animation: 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite' }}></div>
          )}
        </div>

        {/* Scan Percentage Overlay */}
        {scanState === 'SCANNING' && (
          <div style={{ position: 'absolute', bottom: '20%', left: '50%', transform: 'translateX(-50%)', color: '#06b6d4', fontSize: '24px', fontWeight: 'bold', textShadow: '0 0 10px #06b6d4' }}>
            ANALYZING: {matchPercent.toFixed(1)}%
          </div>
        )}
      </div>

      {/* Sidebar Interface */}
      <div style={{ width: '320px', background: 'rgba(15,23,42,0.85)', borderLeft: '1px solid rgba(6,182,212,0.2)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '16px', borderBottom: '1px solid rgba(6,182,212,0.2)', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Fingerprint size={24} color="#06b6d4" />
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '14px', color: '#06b6d4', letterSpacing: '1px' }}>NEXUS BIO-SCANNER</div>
            <div style={{ fontSize: '11px', color: '#94a3b8' }}>Target Identification System</div>
          </div>
        </div>

        <div style={{ flex: 1, padding: '16px', display: 'flex', flexDirection: 'column', gap: '20px', overflowY: 'auto' }}>
          
          <div style={{ display: 'flex', gap: '8px' }}>
            <input 
              type="text" 
              placeholder="Enter Sample ID or Hash..." 
              defaultValue="BIO_HASH_8F912A"
              style={{ flex: 1, background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(6,182,212,0.3)', padding: '10px', borderRadius: '4px', color: '#fff', outline: 'none', fontFamily: 'monospace', fontSize: '12px' }}
            />
            <button 
              onClick={startScan}
              disabled={scanState === 'SCANNING'}
              style={{ background: '#06b6d4', color: '#000', border: 'none', padding: '0 16px', borderRadius: '4px', cursor: scanState === 'SCANNING' ? 'not-allowed' : 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {scanState === 'SCANNING' ? <Activity size={16} className="spin" /> : <Scan size={16} />}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ fontSize: '11px', color: '#94a3b8', letterSpacing: '1px' }}>DATABASE CROSS-REFERENCE</div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', background: 'rgba(255,255,255,0.05)', padding: '8px', borderRadius: '4px' }}>
              <span>Interpol Watchlist</span>
              <span style={{ color: scanState === 'MATCH_FOUND' ? '#10b981' : '#94a3b8' }}>{scanState === 'MATCH_FOUND' ? 'MATCH' : 'PENDING'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', background: 'rgba(255,255,255,0.05)', padding: '8px', borderRadius: '4px' }}>
              <span>CIA Classified Records</span>
              <span style={{ color: scanState === 'MATCH_FOUND' ? '#ef4444' : '#94a3b8' }}>{scanState === 'MATCH_FOUND' ? 'RESTRICTED' : 'PENDING'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', background: 'rgba(255,255,255,0.05)', padding: '8px', borderRadius: '4px' }}>
              <span>Global DNA Registry</span>
              <span style={{ color: scanState === 'MATCH_FOUND' ? '#10b981' : '#94a3b8' }}>{scanState === 'MATCH_FOUND' ? 'MATCH' : 'PENDING'}</span>
            </div>
          </div>

          {/* Animated Suspect Profile */}
          {scanState === 'MATCH_FOUND' && (
            <div 
              style={{ 
                marginTop: 'auto', 
                background: 'rgba(239,68,68,0.1)', 
                border: '1px solid #ef4444', 
                padding: '16px', 
                borderRadius: '8px',
                boxShadow: '0 0 20px rgba(239,68,68,0.2)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ef4444', marginBottom: '12px', fontWeight: 'bold', animation: 'pulse 1.5s infinite' }}>
                <ShieldAlert size={18} /> CRITICAL MATCH FOUND
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ width: '60px', height: '80px', background: 'rgba(0,0,0,0.5)', border: '1px solid #ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }}>
                   {/* Fake Silhouette */}
                   <svg viewBox="0 0 24 24" fill="#ef4444" width="40" height="40" opacity="0.5">
                     <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                   </svg>
                   <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(transparent 50%, rgba(239,68,68,0.2) 50%)', backgroundSize: '100% 4px', pointerEvents: 'none' }}></div>
                </div>
                <div style={{ fontSize: '11px', color: '#cbd5e1', lineHeight: '1.6' }}>
                  <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '13px', marginBottom: '4px' }}>SUBJECT ALFA-7</div>
                  <div>LOC: UNKNOWN</div>
                  <div>THREAT: LEVEL 5 (MAX)</div>
                  <div>AFFILIATION: SYNDICATE</div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
