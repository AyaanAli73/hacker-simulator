import React, { useState, useEffect } from 'react';
import { Globe, MapPin, Radio, Wifi } from 'lucide-react';

export const SatelliteUplinkApp: React.FC = () => {
  const [arcs, setArcs] = useState<{ id: number; x1: number; y1: number; x2: number; y2: number }[]>([]);
  const [connectionState, setConnectionState] = useState<'IDLE' | 'CONNECTING' | 'CONNECTED'>('IDLE');

  useEffect(() => {
    if (connectionState !== 'CONNECTED') {
      setArcs([]);
      return;
    }
    // Generate random transmission arcs
    const interval = setInterval(() => {
      setArcs(prev => {
        const newArc = {
          id: Date.now(),
          x1: 20 + Math.random() * 60,
          y1: 20 + Math.random() * 40,
          x2: 20 + Math.random() * 60,
          y2: 20 + Math.random() * 40,
        };
        const updated = [...prev, newArc];
        if (updated.length > 5) updated.shift();
        return updated;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [connectionState]);

  const handleConnect = () => {
    setConnectionState('CONNECTING');
    setTimeout(() => {
      setConnectionState('CONNECTED');
    }, 3000);
  };

  return (
    <div style={{ width: '100%', height: '100%', background: 'transparent', color: '#e2e8f0', display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-mono)' }}>
      
      {/* Header */}
      <div style={{ padding: '12px 20px', borderBottom: '1px solid rgba(6,182,212,0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(15,23,42,0.8)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Globe color="#06b6d4" />
          <span style={{ fontWeight: 'bold', letterSpacing: 2, color: '#06b6d4' }}>GEO-TRACKING SATELLITE UPLINK</span>
        </div>
        <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#94a3b8' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Wifi size={14} color={connectionState === 'CONNECTED' ? "#10b981" : "#475569"} /> 
            {connectionState === 'CONNECTED' ? 'SIGNAL: OPTIMAL' : 'NO SIGNAL'}
          </span>
          {connectionState === 'CONNECTED' && (
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Radio size={14} color="#ef4444" className="animate-pulse" /> INTERCEPTING
            </span>
          )}
        </div>
      </div>

      {/* Map Area */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        
        {/* Grid Background */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.15, backgroundImage: 'linear-gradient(rgba(6,182,212,1) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,1) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

        {connectionState === 'IDLE' && (
          <button 
            onClick={handleConnect}
            style={{ zIndex: 10, background: 'rgba(6,182,212,0.15)', border: '1px solid rgba(6,182,212,0.5)', padding: '16px 32px', color: '#06b6d4', fontWeight: 'bold', fontSize: 16, cursor: 'pointer', letterSpacing: 2 }}
          >
            ESTABLISH UPLINK
          </button>
        )}

        {connectionState === 'CONNECTING' && (
          <div style={{ zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, color: '#06b6d4' }}>
            <Globe className="animate-spin" size={48} />
            <div style={{ letterSpacing: 2, fontWeight: 'bold' }}>ALIGNING SATELLITE DISH...</div>
          </div>
        )}

        {/* 2D Vector Map Approximation (Using a simple SVG for demo) */}
        <div style={{ width: '80%', height: '80%', position: 'relative', border: '1px solid rgba(6,182,212,0.2)', background: 'rgba(6,182,212,0.05)', opacity: connectionState === 'CONNECTED' ? 1 : 0.2, transition: 'opacity 1s' }}>
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', top: 0, left: 0 }}>
            {/* Fake Continents */}
            <path d="M 20,30 Q 30,20 40,30 T 30,60 Q 20,70 15,50 Z" fill="rgba(6,182,212,0.1)" stroke="#06b6d4" strokeWidth="0.2" />
            <path d="M 60,25 Q 70,15 85,25 T 75,55 Q 60,60 55,40 Z" fill="rgba(6,182,212,0.1)" stroke="#06b6d4" strokeWidth="0.2" />
            <path d="M 50,60 Q 60,55 70,70 T 55,90 Q 45,80 50,60 Z" fill="rgba(6,182,212,0.1)" stroke="#06b6d4" strokeWidth="0.2" />

            {/* Pulsing Nodes & Arcs */}
            {arcs.map(arc => (
              <g key={arc.id}>
                {/* Source Node */}
                <circle cx={arc.x1} cy={arc.y1} r="1.5" fill="#ef4444">
                  <animate attributeName="r" values="1.5; 4; 1.5" dur="1s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1; 0; 1" dur="1s" repeatCount="indefinite" />
                </circle>
                
                {/* Destination Node */}
                <circle cx={arc.x2} cy={arc.y2} r="1" fill="#10b981" />
                
                {/* Connecting Arc */}
                <path 
                  d={`M ${arc.x1},${arc.y1} Q ${(arc.x1+arc.x2)/2},${Math.min(arc.y1, arc.y2) - 20} ${arc.x2},${arc.y2}`} 
                  fill="none" 
                  stroke="#eab308" 
                  strokeWidth="0.5" 
                  strokeDasharray="2,2" 
                >
                  <animate attributeName="stroke-dashoffset" from="10" to="0" dur="0.5s" repeatCount="indefinite" />
                </path>
              </g>
            ))}
          </svg>

          {/* Latitude / Longitude Overlay Lines */}
          <div style={{ position: 'absolute', top: '50%', left: 0, width: '100%', height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
          <div style={{ position: 'absolute', top: 0, left: '50%', width: '1px', height: '100%', background: 'rgba(255,255,255,0.1)' }}></div>
        </div>

        {/* Live Tracking Data Panel */}
        {connectionState === 'CONNECTED' && (
          <div style={{ position: 'absolute', right: 20, top: 20, width: 200, background: 'rgba(2,6,23,0.8)', border: '1px solid #06b6d4', padding: 12, animation: 'fadeIn 0.5s' }}>
            <div style={{ fontSize: 10, color: '#06b6d4', marginBottom: 8, fontWeight: 'bold' }}>ACTIVE THREAT VECTORS</div>
            {arcs.length === 0 && <div style={{ fontSize: 10, color: '#64748b' }}>SCANNING SECTORS...</div>}
            {arcs.map(arc => (
              <div key={arc.id} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: '#e2e8f0', marginBottom: 4 }}>
                <MapPin size={10} color="#ef4444" />
                <span>{arc.x1.toFixed(1)}N, {arc.y1.toFixed(1)}E</span>
                <span style={{ color: '#64748b' }}>{'->'}</span>
                <span>{arc.x2.toFixed(1)}N</span>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
