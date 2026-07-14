import React, { useState, useEffect, useRef } from 'react';

interface FirewallRule {
  id: number;
  source: string;
  dest: string;
  port: number;
  protocol: string;
  action: 'ALLOW' | 'BLOCK' | 'DROP';
  hits: number;
  lastHit: string;
}

const INITIAL_RULES: FirewallRule[] = [
  { id: 1, source: '0.0.0.0/0', dest: '10.0.0.1', port: 22, protocol: 'TCP', action: 'BLOCK', hits: 14892, lastHit: '2s ago' },
  { id: 2, source: '192.168.1.0/24', dest: '10.0.0.1', port: 443, protocol: 'TCP', action: 'ALLOW', hits: 84201, lastHit: '0s ago' },
  { id: 3, source: '0.0.0.0/0', dest: '10.0.0.5', port: 3306, protocol: 'TCP', action: 'DROP', hits: 3012, lastHit: '5s ago' },
  { id: 4, source: '172.16.0.0/16', dest: '10.0.0.1', port: 80, protocol: 'TCP', action: 'ALLOW', hits: 120455, lastHit: '0s ago' },
  { id: 5, source: '0.0.0.0/0', dest: '10.0.0.1', port: 23, protocol: 'TCP', action: 'DROP', hits: 8921, lastHit: '1s ago' },
  { id: 6, source: '10.0.0.0/8', dest: '10.0.0.10', port: 8080, protocol: 'TCP', action: 'ALLOW', hits: 45210, lastHit: '3s ago' },
  { id: 7, source: '0.0.0.0/0', dest: '10.0.0.1', port: 21, protocol: 'TCP', action: 'BLOCK', hits: 6744, lastHit: '8s ago' },
  { id: 8, source: '185.220.0.0/16', dest: '*', port: 0, protocol: '*', action: 'DROP', hits: 28100, lastHit: '0s ago' },
];

export const FirewallApp: React.FC = () => {
  const [rules, setRules] = useState(INITIAL_RULES);
  const [blocked, setBlocked] = useState(52819);
  const [allowed, setAllowed] = useState(249866);
  const [trafficBars, setTrafficBars] = useState<number[]>(Array(20).fill(0).map(() => Math.random() * 100));
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setBlocked(p => p + Math.floor(Math.random() * 15));
      setAllowed(p => p + Math.floor(Math.random() * 50));
      setTrafficBars(prev => [...prev.slice(1), Math.random() * 100]);
      setRules(prev => prev.map(r => ({
        ...r,
        hits: r.hits + Math.floor(Math.random() * (r.action === 'DROP' ? 10 : 30)),
        lastHit: `${Math.floor(Math.random() * 10)}s ago`,
      })));
    }, 1500);
    return () => clearInterval(intervalRef.current as ReturnType<typeof setInterval>);
  }, []);

  const handleBlock = (id: number) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, action: 'BLOCK' } : r));
  };

  return (
    <div style={{ width: '100%', height: '100%', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#e2e8f0', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Top stats bar */}
      <div style={{ display: 'flex', gap: 12, padding: '12px 16px', borderBottom: '1px solid rgba(6,182,212,0.2)' }}>
        <div style={{ flex: 1, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 6, padding: '8px 12px' }}>
          <div style={{ fontSize: 10, color: '#64748b', letterSpacing: 1 }}>BLOCKED</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#ef4444' }}>{blocked.toLocaleString()}</div>
        </div>
        <div style={{ flex: 1, background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 6, padding: '8px 12px' }}>
          <div style={{ fontSize: 10, color: '#64748b', letterSpacing: 1 }}>ALLOWED</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#10b981' }}>{allowed.toLocaleString()}</div>
        </div>
        <div style={{ flex: 2, background: 'rgba(6,182,212,0.05)', border: '1px solid rgba(6,182,212,0.2)', borderRadius: 6, padding: '8px 12px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          <div style={{ fontSize: 10, color: '#64748b', letterSpacing: 1, marginBottom: 4 }}>TRAFFIC FLOW</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 24 }}>
            {trafficBars.map((v, i) => (
              <div key={i} style={{ flex: 1, height: `${v}%`, background: v > 70 ? '#ef4444' : '#06b6d4', borderRadius: 1, transition: 'height 0.3s ease', opacity: 0.7 + (i / trafficBars.length) * 0.3 }} />
            ))}
          </div>
        </div>
      </div>

      {/* Rules table */}
      <div style={{ flex: 1, overflow: 'auto', padding: '0 4px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid rgba(51,65,85,0.6)', color: '#64748b', fontSize: 10, letterSpacing: 1, textTransform: 'uppercase' as const }}>
              <th style={{ padding: '10px 8px', textAlign: 'left' }}>ID</th>
              <th style={{ padding: '10px 8px', textAlign: 'left' }}>Source</th>
              <th style={{ padding: '10px 8px', textAlign: 'left' }}>Dest</th>
              <th style={{ padding: '10px 8px', textAlign: 'left' }}>Port</th>
              <th style={{ padding: '10px 8px', textAlign: 'left' }}>Proto</th>
              <th style={{ padding: '10px 8px', textAlign: 'left' }}>Action</th>
              <th style={{ padding: '10px 8px', textAlign: 'right' }}>Hits</th>
              <th style={{ padding: '10px 8px', textAlign: 'right' }}>Last</th>
              <th style={{ padding: '10px 8px', textAlign: 'right' }}>Controls</th>
            </tr>
          </thead>
          <tbody>
            {rules.map(r => (
              <tr key={r.id} style={{ borderBottom: '1px solid rgba(51,65,85,0.3)', transition: 'background 0.2s', background: r.action === 'BLOCK' ? 'rgba(239,68,68,0.05)' : 'transparent' }}
                onMouseEnter={e => { if (r.action !== 'BLOCK') e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
                onMouseLeave={e => { if (r.action !== 'BLOCK') e.currentTarget.style.background = 'transparent'; }}>
                <td style={{ padding: '8px', color: '#64748b' }}>#{r.id}</td>
                <td style={{ padding: '8px' }}>{r.source}</td>
                <td style={{ padding: '8px' }}>{r.dest}</td>
                <td style={{ padding: '8px', color: '#06b6d4' }}>{r.port || '*'}</td>
                <td style={{ padding: '8px', fontWeight: 700 }}>{r.protocol}</td>
                <td style={{ padding: '8px' }}>
                  <span style={{
                    padding: '2px 8px',
                    borderRadius: 4,
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: 1,
                    background: r.action === 'ALLOW' ? 'rgba(16,185,129,0.15)' : r.action === 'BLOCK' ? 'rgba(239,68,68,0.15)' : 'rgba(234,179,8,0.15)',
                    color: r.action === 'ALLOW' ? '#10b981' : r.action === 'BLOCK' ? '#ef4444' : '#eab308',
                    border: `1px solid ${r.action === 'ALLOW' ? 'rgba(16,185,129,0.3)' : r.action === 'BLOCK' ? 'rgba(239,68,68,0.3)' : 'rgba(234,179,8,0.3)'}`,
                  }}>{r.action}</span>
                </td>
                <td style={{ padding: '8px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{r.hits.toLocaleString()}</td>
                <td style={{ padding: '8px', textAlign: 'right', color: '#64748b' }}>{r.lastHit}</td>
                <td style={{ padding: '8px', textAlign: 'right' }}>
                  {r.action === 'ALLOW' && (
                    <button 
                      onClick={() => handleBlock(r.id)}
                      style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#ef4444', padding: '2px 6px', borderRadius: 4, fontSize: 10, cursor: 'pointer' }}
                    >
                      BLOCK
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
