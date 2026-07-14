import React, { useState, useEffect, useRef } from 'react';
import { Cpu, MemoryStick, Activity, TerminalSquare } from 'lucide-react';

export const DesktopWidgets: React.FC = () => {
  const [cpuData, setCpuData] = useState<number[]>(Array(20).fill(10));
  const [ramData, setRamData] = useState<number[]>(Array(20).fill(30));
  const [logs, setLogs] = useState<string[]>([]);
  const [hackStream, setHackStream] = useState<{ text: string, color: string }[]>([]);
  const hackStreamRef = useRef<HTMLDivElement>(null);

  // Auto-scroll hack stream (only if already near bottom)
  useEffect(() => {
    const el = hackStreamRef.current;
    if (el) {
      const isAtBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 50;
      // Auto scroll if we were at the bottom before the new message arrived
      if (isAtBottom || el.scrollTop === 0) { // scrollTop 0 handles initial load
        el.scrollTop = el.scrollHeight;
      }
    }
  }, [hackStream]);

  // Update graphs
  useEffect(() => {
    const interval = setInterval(() => {
      setCpuData(prev => {
        const next = [...prev.slice(1), 10 + Math.random() * 80];
        return next;
      });
      setRamData(prev => {
        let last = prev[prev.length - 1];
        last = Math.max(10, Math.min(95, last + (Math.random() * 10 - 5)));
        return [...prev.slice(1), last];
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Update network logs
  useEffect(() => {
    const events = [
      'ACK from 192.168.1.104',
      'Dropped packet [ETH0]',
      'TLS handshake success',
      'Port scan detected [TCP:443]',
      'Analyzing payload signature...',
      'Memory segment 0x00A3F1 freed',
      'Encrypted tunnel active',
      'Incoming connection from 10.0.0.5'
    ];
    const interval = setInterval(() => {
      setLogs(prev => {
        const next = [...prev, `[${new Date().toISOString().substring(11,19)}] ${events[Math.floor(Math.random() * events.length)]}`];
        if (next.length > 15) next.shift();
        return next;
      });
    }, 800);
    return () => clearInterval(interval);
  }, []);

  // Auto-scrolling colorful hacking stream
  useEffect(() => {
    const streams = [
      { text: '0x8F9A2B: BUFFER_OVERFLOW_DETECTED', color: '#ef4444' },
      { text: 'Bypassing mainframe security protocols...', color: '#10b981' },
      { text: 'Decrypted Hash: 9d4e1e23bd5b727046a9e3b4b7db57bd', color: '#06b6d4' },
      { text: 'Executing payload injection...', color: '#eab308' },
      { text: 'Connection routed through proxy [7 proxies]', color: '#a855f7' },
      { text: 'ACCESS GRANTED: Root privileges obtained.', color: '#10b981' },
      { text: 'Downloading encrypted archives: 42%...', color: '#06b6d4' },
      { text: 'Warning: IDS triggered on subnet 10.4.x.x', color: '#ef4444' },
      { text: 'Patching kernel memory space at 0xFFFFFFFF81000000', color: '#8b5cf6' },
      { text: 'Deploying counter-measures against trace...', color: '#f59e0b' }
    ];
    
    const interval = setInterval(() => {
      setHackStream(prev => {
        const randomMsg = streams[Math.floor(Math.random() * streams.length)];
        const next = [...prev, { 
          text: `root@nexus:~# ${randomMsg.text}`, 
          color: randomMsg.color 
        }];
        if (next.length > 500) next.shift(); // Keep up to 500 lines so user can scroll up
        return next;
      });
    }, 400); // Fast scrolling
    return () => clearInterval(interval);
  }, []);

  // Generate SVG path for a line chart
  const renderChart = (data: number[], color: string) => {
    const w = 240;
    const h = 50;
    const dx = w / (data.length - 1);
    const path = data.map((val, i) => {
      const x = i * dx;
      const y = h - (val / 100) * h;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    return (
      <svg width={w} height={h} className="widget-graph-svg">
        <path d={path} fill="none" stroke={color} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <path d={`${path} L ${w} ${h} L 0 ${h} Z`} fill={color} fillOpacity="0.1" />
      </svg>
    );
  };

  return (
    <div className="desktop-widgets" style={{ width: 'auto', display: 'flex', flexDirection: 'row', gap: 16, alignItems: 'flex-start', pointerEvents: 'auto' }}>
      
      {/* LEFT COLUMN: LIVE OPERATIONS */}
      <div style={{ width: '260px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="widget-panel" style={{ 
          height: '280px',
          display: 'flex', 
          flexDirection: 'column' 
        }}>
          <div className="widget-header">
            <TerminalSquare size={14} color="#06b6d4" /> <span style={{ color: '#06b6d4' }}>LIVE_OPERATIONS</span>
          </div>
          <div ref={hackStreamRef} className="widget-log-container" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', marginTop: '8px', overflowY: 'auto', flex: 1, paddingRight: '8px', scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {hackStream.map((item, i) => (
              <div key={i} style={{ color: item.color, marginBottom: '6px', textShadow: `0 0 5px ${item.color}88`, wordWrap: 'break-word' }}>
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: ORIGINAL WIDGETS */}
      <div style={{ width: '260px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="widget-panel">
          <div className="widget-header">
            <Cpu size={14} /> <span>SYSTEM_LOAD</span>
          </div>
          <div className="widget-value">{cpuData[cpuData.length - 1].toFixed(1)}%</div>
          <div className="widget-graph">
            {renderChart(cpuData, '#06b6d4')}
          </div>
        </div>

        <div className="widget-panel">
          <div className="widget-header">
            <MemoryStick size={14} /> <span>MEMORY_ALLOC</span>
          </div>
          <div className="widget-value">{ramData[ramData.length - 1].toFixed(1)}%</div>
          <div className="widget-graph">
            {renderChart(ramData, '#10b981')}
          </div>
        </div>

        <div className="widget-panel widget-panel-tall">
          <div className="widget-header">
            <Activity size={14} /> <span>NET_INTERCEPTS</span>
          </div>
          <div className="widget-log-container">
            {logs.map((log, i) => (
              <div key={i} className="widget-log-line">{log}</div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};
