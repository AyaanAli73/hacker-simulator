import React, { useState, useEffect } from 'react';
import { Server, Shield, Database, Router, HelpCircle, Activity, Cpu, HardDrive } from 'lucide-react';

const NODES = [
  { id: 1, x: 100, y: 200, label: 'CORE_ROUTER', ip: '10.0.0.1', type: 'router', status: 'online', load: 45 },
  { id: 2, x: 250, y: 100, label: 'DMZ_FIREWALL', ip: '172.16.0.1', type: 'firewall', status: 'alert', load: 88 },
  { id: 3, x: 250, y: 300, label: 'PROXY_NODE_A', ip: '192.168.1.10', type: 'proxy', status: 'online', load: 32 },
  { id: 4, x: 400, y: 100, label: 'AUTH_DB', ip: '10.0.0.5', type: 'database', status: 'secure', load: 12 },
  { id: 5, x: 400, y: 300, label: 'APP_SERVER_1', ip: '10.0.1.20', type: 'server', status: 'online', load: 67 },
  { id: 6, x: 550, y: 200, label: 'BACKUP_DB', ip: '10.0.0.6', type: 'database', status: 'syncing', load: 95 },
  { id: 7, x: 650, y: 300, label: 'TARGET_NODE', ip: 'UNKNOWN', type: 'unknown', status: 'offline', load: 0 }
];

const EDGES = [
  { source: 1, target: 2 },
  { source: 1, target: 3 },
  { source: 2, target: 4 },
  { source: 3, target: 5 },
  { source: 4, target: 6 },
  { source: 5, target: 6 },
  { source: 6, target: 7 }
];

const NodeIcon = ({ type }: { type: string }) => {
  switch(type) {
    case 'router': return <Router size={20} />;
    case 'firewall': return <Shield size={20} />;
    case 'database': return <Database size={20} />;
    case 'server': return <Server size={20} />;
    case 'proxy': return <Activity size={20} />;
    default: return <HelpCircle size={20} />;
  }
};

export const NetworkMapApp: React.FC = () => {
  const [activeNode, setActiveNode] = useState<number | null>(1);
  const [metrics, setMetrics] = useState({ ping: 12, drops: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setMetrics({
        ping: Math.floor(Math.random() * 30) + 5,
        drops: Math.random() > 0.9 ? Math.floor(Math.random() * 3) : 0
      });
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const activeNodeData = NODES.find(n => n.id === activeNode);

  return (
    <div style={{ display: 'flex', width: '100%', height: '100%', background: 'transparent', color: '#cbd5e1', fontFamily: 'monospace' }}>
      
      {/* MAP AREA */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 10, left: 10, fontSize: '10px', color: '#06b6d4', opacity: 0.6 }}>
          GLOBAL_TOPOLOGY_VIEW [LIVE]
        </div>

        {/* SVG EDGES */}
        <svg style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none' }}>
          <defs>
            <linearGradient id="glowLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          
          {EDGES.map((edge, i) => {
            const s = NODES.find(n => n.id === edge.source);
            const t = NODES.find(n => n.id === edge.target);
            if (!s || !t) return null;
            return (
              <g key={i}>
                {/* Base Line */}
                <line x1={s.x} y1={s.y} x2={t.x} y2={t.y} stroke="#1e293b" strokeWidth="2" />
                {/* Animated Packet Flow */}
                <line 
                  x1={s.x} y1={s.y} x2={t.x} y2={t.y} 
                  stroke="url(#glowLine)" 
                  strokeWidth="2"
                  strokeDasharray="15 100"
                  style={{ animation: 'flow 2s linear infinite' }}
                />
              </g>
            );
          })}
        </svg>

        {/* NODES */}
        {NODES.map(node => {
          const isActive = activeNode === node.id;
          const color = node.status === 'alert' ? '#ef4444' : node.status === 'offline' ? '#64748b' : '#10b981';
          
          return (
            <div
              key={node.id}
              onClick={() => setActiveNode(node.id)}
              style={{
                position: 'absolute',
                left: node.x,
                top: node.y,
                transform: 'translate(-50%, -50%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                cursor: 'pointer',
                zIndex: isActive ? 10 : 1
              }}
            >
              {isActive && (
                <div style={{ position: 'absolute', width: 60, height: 60, border: `1px dashed ${color}`, borderRadius: '50%', animation: 'spin-slow 4s linear infinite' }} />
              )}
              
              <div style={{
                width: 40, height: 40, borderRadius: 8,
                background: isActive ? 'rgba(15,23,42,0.9)' : 'rgba(15,23,42,0.7)',
                border: `2px solid ${color}`,
                boxShadow: isActive ? `0 0 15px ${color}` : 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: color,
                transition: 'all 0.3s'
              }}>
                <NodeIcon type={node.type} />
              </div>
              
              <div style={{ marginTop: 8, background: 'rgba(0,0,0,0.7)', padding: '2px 6px', borderRadius: 4, border: '1px solid #334155', fontSize: '10px', textAlign: 'center' }}>
                <div style={{ color: '#e2e8f0', fontWeight: 'bold' }}>{node.label}</div>
                <div style={{ color: '#94a3b8' }}>{node.ip}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* SIDE PANEL */}
      <div style={{ width: '250px', borderLeft: '1px solid #1e293b', background: 'rgba(15,23,42,0.5)', padding: '16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ color: '#06b6d4', borderBottom: '1px solid #1e293b', paddingBottom: 8, marginBottom: 8 }}>
          NODE_INSPECTOR
        </div>

        {activeNodeData ? (
          <>
            <div>
              <div style={{ fontSize: 10, color: '#64748b' }}>IDENTIFIER</div>
              <div style={{ color: '#f8fafc', fontSize: 14, fontWeight: 'bold' }}>{activeNodeData.label}</div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <div>
                <div style={{ fontSize: 10, color: '#64748b' }}>IPv4 ADDRESS</div>
                <div style={{ color: '#e2e8f0' }}>{activeNodeData.ip}</div>
              </div>
              <div>
                <div style={{ fontSize: 10, color: '#64748b' }}>STATUS</div>
                <div style={{ 
                  color: activeNodeData.status === 'alert' ? '#ef4444' : activeNodeData.status === 'offline' ? '#64748b' : '#10b981',
                  textTransform: 'uppercase'
                }}>{activeNodeData.status}</div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid #1e293b', paddingTop: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <Cpu size={14} color="#94a3b8" /> <span style={{ fontSize: 10, color: '#94a3b8' }}>COMPUTE_LOAD</span>
              </div>
              <div style={{ width: '100%', height: 6, background: '#1e293b', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ width: `${activeNodeData.load}%`, height: '100%', background: activeNodeData.load > 80 ? '#ef4444' : '#06b6d4', transition: 'width 1s' }} />
              </div>
              <div style={{ fontSize: 10, textAlign: 'right', marginTop: 4 }}>{activeNodeData.load}%</div>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <Activity size={14} color="#94a3b8" /> <span style={{ fontSize: 10, color: '#94a3b8' }}>NETWORK_METRICS</span>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: 8, borderRadius: 4, fontSize: 11 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ color: '#64748b' }}>Latency:</span>
                  <span style={{ color: '#10b981' }}>{activeNodeData.status === 'offline' ? 'ERR' : `${metrics.ping}ms`}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748b' }}>Packet Loss:</span>
                  <span style={{ color: metrics.drops > 0 ? '#ef4444' : '#10b981' }}>{activeNodeData.status === 'offline' ? 'ERR' : `${metrics.drops}%`}</span>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 'auto' }}>
              <button style={{ width: '100%', padding: '8px', background: 'transparent', border: '1px solid #06b6d4', color: '#06b6d4', borderRadius: 4, cursor: 'pointer', fontSize: 11, textTransform: 'uppercase' }}>
                Run Diagnostics
              </button>
            </div>
          </>
        ) : (
          <div style={{ color: '#64748b', fontSize: 12, textAlign: 'center', marginTop: 40 }}>
            SELECT A NODE TO VIEW DETAILS
          </div>
        )}
      </div>

      <style>{`
        @keyframes flow {
          to { stroke-dashoffset: -115; }
        }
      `}</style>
    </div>
  );
};
