import React, { useState, useEffect, useRef } from 'react';

interface Packet {
  id: number;
  time: string;
  source: string;
  dest: string;
  proto: string;
  info: string;
  isRed: boolean;
}

const PROTOS = ['TCP', 'UDP', 'HTTP', 'HTTPS', 'SSH', 'ICMP'];
const IPS = ['192.168.1.1', '10.0.0.5', '172.16.254.1', '192.168.1.100', '10.0.0.254', '8.8.8.8'];

const PROTO_COLORS: Record<string, string> = {
  TCP: '#60a5fa', UDP: '#f472b6', HTTP: '#a78bfa', HTTPS: '#34d399', SSH: '#fbbf24', ICMP: '#fb923c'
};

export const TrafficApp: React.FC = () => {
  const [packets, setPackets] = useState<Packet[]>([]);
  const [isCapturing, setIsCapturing] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    if (!isCapturing) return;
    const interval = setInterval(() => {
      const source = IPS[Math.floor(Math.random() * IPS.length)];
      let dest = IPS[Math.floor(Math.random() * IPS.length)];
      while (dest === source) dest = IPS[Math.floor(Math.random() * IPS.length)];
      const proto = PROTOS[Math.floor(Math.random() * PROTOS.length)];
      const isRed = Math.random() > 0.85;
      const p: Packet = {
        id: nextId.current++,
        time: new Date().toISOString().split('T')[1].slice(0, -1),
        source, dest, proto,
        info: isRed ? 'MALFORMED PACKET DETECTED' : `Standard ${proto} traffic payload len=${Math.floor(Math.random() * 1500)}`,
        isRed
      };
      setPackets(prev => [...prev.slice(-100), p]);
      if (containerRef.current) containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }, 300 + Math.random() * 500);
    return () => clearInterval(interval);
  }, [isCapturing]);

  return (
    <div className="traffic-app">
      <div className="traffic-toolbar">
        <button
          className={`traffic-btn ${isCapturing ? 'traffic-btn-stop' : 'traffic-btn-start'}`}
          onClick={() => setIsCapturing(!isCapturing)}
        >
          {isCapturing ? '■ STOP CAPTURE' : '▶ START CAPTURE'}
        </button>
        <button className="traffic-btn traffic-btn-clear" onClick={() => setPackets([])}>CLEAR LOG</button>
      </div>
      <div className="traffic-header">
        <div className="traffic-col-no">No.</div>
        <div className="traffic-col-time">Time</div>
        <div className="traffic-col-ip">Source</div>
        <div className="traffic-col-ip">Destination</div>
        <div className="traffic-col-proto">Proto</div>
        <div className="traffic-col-info">Info</div>
      </div>
      <div className="traffic-body" ref={containerRef}>
        {packets.map(p => (
          <div key={p.id} className={`traffic-row ${p.isRed ? 'malicious' : ''}`}>
            <div className="traffic-col-no">{p.id}</div>
            <div className="traffic-col-time">{p.time}</div>
            <div className="traffic-col-ip">{p.source}</div>
            <div className="traffic-col-ip">{p.dest}</div>
            <div className="traffic-col-proto" style={{ color: p.isRed ? '' : (PROTO_COLORS[p.proto] || '#94a3b8') }}>{p.proto}</div>
            <div className="traffic-col-info">{p.info}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
