import React, { useState, useEffect } from 'react';
import { Activity, Cpu, HardDrive, Network } from 'lucide-react';

export const SystemMonitorApp: React.FC = () => {
  const [cpuHistory, setCpuHistory] = useState<number[]>(Array(20).fill(20));
  const [ramHistory, setRamHistory] = useState<number[]>(Array(20).fill(45));
  const [processes, setProcesses] = useState([
    { id: 1024, name: 'agent_core.exe', cpu: 12.4, ram: '245 MB' },
    { id: 2450, name: 'net_sniffer.sys', cpu: 4.2, ram: '89 MB' },
    { id: 892, name: 'crypto_miner.exe', cpu: 75.1, ram: '1.2 GB' },
    { id: 3341, name: 'ui_renderer.dll', cpu: 2.1, ram: '120 MB' },
    { id: 4, name: 'System', cpu: 0.5, ram: '4 MB' }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuHistory(prev => {
        const next = [...prev.slice(1), Math.floor(Math.random() * 60) + 20];
        return next;
      });
      setRamHistory(prev => {
        const next = [...prev.slice(1), Math.floor(Math.random() * 10) + 40];
        return next;
      });
      setProcesses(prev => prev.map(p => {
        if (p.name === 'crypto_miner.exe') return { ...p, cpu: 70 + Math.random() * 20 };
        if (p.name === 'agent_core.exe') return { ...p, cpu: 10 + Math.random() * 5 };
        return p;
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const currentCpu = cpuHistory[cpuHistory.length - 1];
  const currentRam = ramHistory[ramHistory.length - 1];

  const renderGraph = (data: number[], color: string) => {
    const max = 100;
    return (
      <div style={{ display: 'flex', alignItems: 'flex-end', height: '80px', gap: '2px', padding: '8px', background: 'rgba(0,0,0,0.3)', borderRadius: '4px' }}>
        {data.map((val, i) => (
          <div key={i} style={{ flex: 1, backgroundColor: color, height: `${(val / max) * 100}%`, transition: 'height 0.3s' }} />
        ))}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', height: '100%', background: 'transparent', color: '#e2e8f0', fontFamily: 'var(--font-ui)' }}>
      {/* SIDEBAR */}
      <div style={{ width: '220px', borderRight: '1px solid #1e293b', padding: '16px', background: 'rgba(255,255,255,0.02)', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '12px', fontWeight: 'bold' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Cpu size={14} color="#06b6d4" /> CPU</span>
            <span style={{ color: '#06b6d4' }}>{currentCpu.toFixed(0)}%</span>
          </div>
          {renderGraph(cpuHistory, '#06b6d4')}
        </div>
        
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '12px', fontWeight: 'bold' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><HardDrive size={14} color="#10b981" /> MEMORY</span>
            <span style={{ color: '#10b981' }}>{currentRam.toFixed(0)}%</span>
          </div>
          {renderGraph(ramHistory, '#10b981')}
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '12px', fontWeight: 'bold' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Network size={14} color="#8b5cf6" /> NETWORK</span>
            <span style={{ color: '#8b5cf6' }}>2.4 MB/s</span>
          </div>
          <div style={{ height: '80px', background: 'rgba(0,0,0,0.3)', borderRadius: '4px', position: 'relative', overflow: 'hidden' }}>
             <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', background: 'linear-gradient(to top, rgba(139, 92, 246, 0.5), transparent)' }} />
             <svg width="100%" height="100%" preserveAspectRatio="none">
               <polyline points="0,60 40,40 80,70 120,30 160,50 200,20" fill="none" stroke="#8b5cf6" strokeWidth="2" vectorEffect="non-scaling-stroke" />
             </svg>
          </div>
        </div>
      </div>

      {/* MAIN LIST */}
      <div style={{ flex: 1, padding: '16px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '16px', color: '#cbd5e1' }}>PROCESS LIST</div>
        <div style={{ display: 'flex', borderBottom: '1px solid #1e293b', paddingBottom: '8px', marginBottom: '8px', fontSize: '11px', color: '#64748b', fontWeight: 'bold' }}>
          <div style={{ width: '60px' }}>PID</div>
          <div style={{ flex: 1 }}>PROCESS NAME</div>
          <div style={{ width: '80px', textAlign: 'right' }}>CPU</div>
          <div style={{ width: '80px', textAlign: 'right' }}>MEMORY</div>
        </div>
        
        <div style={{ flex: 1, overflowY: 'auto', fontSize: '12px', fontFamily: 'var(--font-mono)' }}>
          {processes.sort((a,b) => b.cpu - a.cpu).map(p => (
            <div key={p.id} style={{ display: 'flex', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ width: '60px', color: '#64748b' }}>{p.id}</div>
              <div style={{ flex: 1, color: p.name === 'crypto_miner.exe' ? '#ef4444' : '#e2e8f0' }}>{p.name}</div>
              <div style={{ width: '80px', textAlign: 'right', color: p.cpu > 50 ? '#ef4444' : '#10b981' }}>{p.cpu.toFixed(1)}%</div>
              <div style={{ width: '80px', textAlign: 'right', color: '#94a3b8' }}>{p.ram}</div>
            </div>
          ))}
        </div>
        
        <div style={{ borderTop: '1px solid #1e293b', paddingTop: '12px', display: 'flex', justifyContent: 'flex-end' }}>
          <button style={{ background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', padding: '6px 12px', borderRadius: '4px', fontSize: '11px', cursor: 'pointer' }}>End Task</button>
        </div>
      </div>
    </div>
  );
};
