import React, { useState, useEffect, useRef } from 'react';
import { Activity, Cpu, Database, Server, Zap } from 'lucide-react';

export const BitcoinMinerApp: React.FC = () => {
  const [logs, setLogs] = useState<{ text: string; time: string; color: string }[]>([]);
  const [stats, setStats] = useState({ hashRate: 145.2, temp: 72, power: 3450, shares: 0, btc: 0.00041020 });
  const [isMining, setIsMining] = useState(false);
  const logEndRef = useRef<HTMLDivElement>(null);

  const addLog = (text: string, color: string = '#cbd5e1') => {
    const time = new Date().toLocaleTimeString([], { hour12: false });
    setLogs(prev => [...prev.slice(-49), { text, time, color }]);
  };

  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  useEffect(() => {
    if (!isMining) return;
    
    // Simulate mining events
    const interval = setInterval(() => {
      setStats(prev => ({
        hashRate: 140 + Math.random() * 15,
        temp: Math.min(85, prev.temp + (Math.random() > 0.5 ? 1 : -1)),
        power: 3400 + Math.floor(Math.random() * 100),
        shares: prev.shares + (Math.random() > 0.7 ? 1 : 0),
        btc: prev.btc + (Math.random() > 0.8 ? 0.00000015 : 0)
      }));

      // Random logs
      const rand = Math.random();
      if (rand > 0.85) addLog('Share accepted! (45ms)', '#10b981');
      else if (rand > 0.8) addLog('New block detected on network', '#06b6d4');
      else if (rand > 0.95) addLog('Stale share rejected', '#ef4444');
      else addLog(`Hashing... diff ${Math.floor(Math.random() * 100000)}G`, '#64748b');

    }, 800);

    return () => clearInterval(interval);
  }, [isMining]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'transparent', color: '#e2e8f0', fontFamily: 'var(--font-mono)' }}>
      {/* HEADER STATS */}
      <div style={{ padding: '16px', display: 'flex', gap: '16px', borderBottom: '1px solid #1e293b', background: 'rgba(255,255,255,0.02)' }}>
        <div style={{ flex: 1, background: 'rgba(0,0,0,0.5)', padding: '12px', borderRadius: '8px', border: '1px solid #1e293b' }}>
          <div style={{ fontSize: '10px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px' }}><Activity size={12}/> HASH RATE</div>
          <div style={{ fontSize: '20px', color: '#06b6d4', fontWeight: 'bold' }}>{stats.hashRate.toFixed(1)} <span style={{fontSize: '12px', color:'#94a3b8'}}>TH/s</span></div>
        </div>
        <div style={{ flex: 1, background: 'rgba(0,0,0,0.5)', padding: '12px', borderRadius: '8px', border: '1px solid #1e293b' }}>
          <div style={{ fontSize: '10px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px' }}><Cpu size={12}/> GPU TEMP</div>
          <div style={{ fontSize: '20px', color: stats.temp > 80 ? '#ef4444' : '#f59e0b', fontWeight: 'bold' }}>{stats.temp}°C</div>
        </div>
        <div style={{ flex: 1, background: 'rgba(0,0,0,0.5)', padding: '12px', borderRadius: '8px', border: '1px solid #1e293b' }}>
          <div style={{ fontSize: '10px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px' }}><Zap size={12}/> POWER</div>
          <div style={{ fontSize: '20px', color: '#8b5cf6', fontWeight: 'bold' }}>{stats.power} <span style={{fontSize: '12px', color:'#94a3b8'}}>W</span></div>
        </div>
        <div style={{ flex: 1, background: 'rgba(0,0,0,0.5)', padding: '12px', borderRadius: '8px', border: '1px solid #10b981' }}>
          <div style={{ fontSize: '10px', color: '#10b981', display: 'flex', alignItems: 'center', gap: '6px' }}><Database size={12}/> MINED (BTC)</div>
          <div style={{ fontSize: '20px', color: '#10b981', fontWeight: 'bold' }}>{stats.btc.toFixed(8)}</div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        
        {/* LOG TERMINAL */}
        <div style={{ flex: 2, padding: '12px', overflowY: 'auto', background: 'rgba(0,0,0,0.3)', fontSize: '11px', display: 'flex', flexDirection: 'column' }}>
          {logs.length === 0 && <div style={{color: '#64748b'}}>Miner is idle. Click "Start Mining" to begin.</div>}
          {logs.map((log, i) => (
            <div key={i} style={{ display: 'flex', gap: '12px', marginBottom: '4px' }}>
              <span style={{ color: '#475569' }}>[{log.time}]</span>
              <span style={{ color: log.color }}>{log.text}</span>
            </div>
          ))}
          <div ref={logEndRef} />
        </div>

        {/* CONTROLS */}
        <div style={{ flex: 1, borderLeft: '1px solid #1e293b', padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px', background: 'rgba(255,255,255,0.02)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ fontSize: '10px', color: '#64748b' }}>MINING POOL</div>
            <select style={{ background: 'transparent', color: '#e2e8f0', border: '1px solid #334155', padding: '8px', borderRadius: '4px', outline: 'none' }}>
              <option>stratum+tcp://btc.viabtc.com:3333</option>
              <option>stratum+tcp://pool.binance.com:8888</option>
              <option>stratum+tcp://us-east.slushpool.com:3333</option>
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ fontSize: '10px', color: '#64748b' }}>WORKER ID</div>
            <input type="text" defaultValue="agent_nexus_01" style={{ background: 'transparent', color: '#e2e8f0', border: '1px solid #334155', padding: '8px', borderRadius: '4px', outline: 'none' }} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderTop: '1px solid #1e293b', borderBottom: '1px solid #1e293b' }}>
            <span style={{ fontSize: '12px', color: '#94a3b8' }}>Accepted Shares</span>
            <span style={{ fontSize: '12px', color: '#10b981', fontWeight: 'bold' }}>{stats.shares}</span>
          </div>

          <div style={{ marginTop: 'auto' }}>
            <button 
              onClick={() => {
                if (!isMining) addLog('Starting miner payload...', '#06b6d4');
                else addLog('Miner stopped.', '#ef4444');
                setIsMining(!isMining);
              }}
              style={{
                width: '100%', padding: '12px', borderRadius: '4px', border: 'none', cursor: 'pointer', fontWeight: 'bold', letterSpacing: '1px',
                background: isMining ? '#ef4444' : '#10b981', color: '#fff', transition: '0.2s'
              }}
            >
              {isMining ? 'STOP MINING' : 'START MINING'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
