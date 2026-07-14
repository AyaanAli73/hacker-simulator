import React, { useState, useEffect } from 'react';

interface TrackedIP {
  ip: string;
  country: string;
  city: string;
  isp: string;
  lat: number;
  lng: number;
  threat: number; // 0-100
  status: 'TRACKING' | 'IDENTIFIED' | 'BLOCKED';
  lastSeen: string;
}

const TRACKED_IPS: TrackedIP[] = [
  { ip: '185.220.101.42', country: 'Russia', city: 'Moscow', isp: 'Selectel Ltd', lat: 55.7, lng: 37.6, threat: 95, status: 'TRACKING', lastSeen: '2s ago' },
  { ip: '203.0.113.77', country: 'China', city: 'Shenzhen', isp: 'ChinaNet', lat: 22.5, lng: 114.0, threat: 88, status: 'TRACKING', lastSeen: '5s ago' },
  { ip: '94.140.14.14', country: 'Iran', city: 'Tehran', isp: 'ParsOnline', lat: 35.6, lng: 51.3, threat: 72, status: 'IDENTIFIED', lastSeen: '12s ago' },
  { ip: '45.33.32.156', country: 'USA', city: 'Fremont', isp: 'Linode LLC', lat: 37.5, lng: -121.9, threat: 45, status: 'IDENTIFIED', lastSeen: '20s ago' },
  { ip: '176.10.104.240', country: 'Switzerland', city: 'Zurich', isp: 'PrivateVPN', lat: 47.3, lng: 8.5, threat: 60, status: 'BLOCKED', lastSeen: '1m ago' },
  { ip: '104.244.76.13', country: 'Luxembourg', city: 'Roost', isp: 'FranTech', lat: 49.6, lng: 6.1, threat: 82, status: 'TRACKING', lastSeen: '3s ago' },
];

export const IPTrackerApp: React.FC = () => {
  const [ips, setIPs] = useState(TRACKED_IPS);
  const [selected, setSelected] = useState<TrackedIP | null>(null);
  const [searchInput, setSearchInput] = useState('');
  const [isTracing, setIsTracing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setIPs(prev => prev.map(ip => ({
        ...ip,
        threat: Math.max(0, Math.min(100, ip.threat + Math.floor(Math.random() * 11) - 5)),
        lastSeen: ip.status === 'TRACKING' ? `${Math.floor(Math.random() * 10)}s ago` : ip.lastSeen,
      })));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleTrace = () => {
    if (!searchInput) return;
    setIsTracing(true);
    setTimeout(() => {
      const newIp: TrackedIP = {
        ip: searchInput,
        country: ['Unknown', 'Brazil', 'Germany', 'Japan'][Math.floor(Math.random() * 4)],
        city: ['Unknown City', 'Sao Paulo', 'Berlin', 'Tokyo'][Math.floor(Math.random() * 4)],
        isp: 'Unknown Network',
        lat: Math.random() * 180 - 90,
        lng: Math.random() * 360 - 180,
        threat: Math.floor(Math.random() * 100),
        status: 'TRACKING',
        lastSeen: '0s ago'
      };
      setIPs([newIp, ...ips]);
      setSelected(newIp);
      setIsTracing(false);
      setSearchInput('');
      showToast(`Trace route established for ${newIp.ip}`);
    }, 2500);
  };

  const handleBlock = () => {
    if (!selected) return;
    setIPs(prev => prev.map(i => i.ip === selected.ip ? { ...i, status: 'BLOCKED' } : i));
    setSelected({ ...selected, status: 'BLOCKED' });
    showToast(`IP ${selected.ip} has been blocked at the firewall level.`);
  };

  const threatColor = (t: number) => {
    if (t >= 80) return '#ef4444';
    if (t >= 50) return '#f97316';
    if (t >= 30) return '#eab308';
    return '#10b981';
  };

  const statusIcon = (s: string) => {
    switch (s) {
      case 'TRACKING': return '◉';
      case 'IDENTIFIED': return '◆';
      case 'BLOCKED': return '✕';
      default: return '●';
    }
  };

  return (
    <div style={{ width: '100%', height: '100%', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#e2e8f0', display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
      
      {toast && (
        <div style={{ position: 'absolute', top: 60, right: 16, background: '#10b981', color: '#000', padding: '12px 16px', borderRadius: '4px', fontWeight: 'bold', zIndex: 10, animation: 'fadeIn 0.2s' }}>
          {toast}
        </div>
      )}

      {/* Header */}
      <div style={{ padding: '12px 16px', borderBottom: '1px solid rgba(6,182,212,0.2)', display: 'flex', gap: 8, alignItems: 'center' }}>
        <div style={{ display: 'flex', flex: 1, gap: 8 }}>
          <input
            type="text"
            placeholder="Enter IP address…"
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleTrace()}
            autoComplete="off"
            spellCheck={false}
            disabled={isTracing}
            style={{
              flex: 1, background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(51,65,85,0.6)',
              borderRadius: 6, padding: '8px 12px', color: '#e2e8f0', fontFamily: 'var(--font-mono)',
              fontSize: 12, outline: 'none', opacity: isTracing ? 0.5 : 1
            }}
          />
          <button onClick={handleTrace} disabled={isTracing} style={{
            background: isTracing ? 'rgba(51,65,85,0.4)' : 'rgba(6,182,212,0.15)', border: '1px solid rgba(6,182,212,0.4)',
            color: isTracing ? '#64748b' : '#06b6d4', padding: '8px 16px', borderRadius: 6, cursor: isTracing ? 'default' : 'pointer',
            fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 11, letterSpacing: 1,
            transition: 'all 0.2s'
          }}>
            {isTracing ? 'TRACING...' : 'TRACE'}
          </button>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* IP List */}
        <div style={{ flex: 1, overflow: 'auto' }}>
          {ips.map((ip, i) => (
            <div
              key={i}
              onClick={() => setSelected(ip)}
              style={{
                padding: '12px 16px', borderBottom: '1px solid rgba(51,65,85,0.3)',
                cursor: 'pointer', transition: 'background 0.1s',
                background: selected?.ip === ip.ip ? 'rgba(6,182,212,0.1)' : 'transparent',
                display: 'flex', alignItems: 'center', gap: 12,
              }}
              onMouseEnter={e => { if (selected?.ip !== ip.ip) e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; }}
              onMouseLeave={e => { if (selected?.ip !== ip.ip) e.currentTarget.style.background = 'transparent'; }}
            >
              <span style={{ color: ip.status === 'TRACKING' ? '#ef4444' : ip.status === 'IDENTIFIED' ? '#eab308' : '#64748b', fontSize: 16 }}>{statusIcon(ip.status)}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, marginBottom: 2 }}>{ip.ip}</div>
                <div style={{ fontSize: 11, color: '#64748b' }}>{ip.city}, {ip.country} • {ip.isp}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                  <div style={{ width: 60, height: 6, background: '#1e293b', borderRadius: 999, overflow: 'hidden' }}>
                    <div style={{ width: `${ip.threat}%`, height: '100%', background: threatColor(ip.threat), transition: 'width 0.5s, background 0.5s', borderRadius: 999 }} />
                  </div>
                  <span style={{ color: threatColor(ip.threat), fontWeight: 700, fontSize: 11, fontVariantNumeric: 'tabular-nums' as const, width: 28, textAlign: 'right' }}>{ip.threat}%</span>
                </div>
                <div style={{ fontSize: 10, color: '#64748b' }}>{ip.lastSeen}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Detail sidebar */}
        {selected && (
          <div style={{ width: 240, borderLeft: '1px solid rgba(6,182,212,0.2)', padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#64748b', letterSpacing: 1.5 }}>IP INTEL</div>
            <div style={{ background: 'rgba(15,23,42,0.5)', border: '1px solid rgba(51,65,85,0.4)', borderRadius: 8, padding: 12 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#06b6d4', marginBottom: 8 }}>{selected.ip}</div>
              {[
                ['Country', selected.country],
                ['City', selected.city],
                ['ISP', selected.isp],
                ['Coords', `${selected.lat}°, ${selected.lng}°`],
                ['Status', selected.status],
              ].map(([label, value]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid rgba(51,65,85,0.2)' }}>
                  <span style={{ color: '#64748b', fontSize: 10, letterSpacing: 1 }}>{label}</span>
                  <span style={{ fontWeight: 500, fontSize: 11 }}>{value}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <button onClick={handleBlock} disabled={selected.status === 'BLOCKED'} style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.4)', color: '#ef4444', padding: '8px', borderRadius: 6, cursor: selected.status === 'BLOCKED' ? 'default' : 'pointer', fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, letterSpacing: 1, opacity: selected.status === 'BLOCKED' ? 0.5 : 1 }}>
                {selected.status === 'BLOCKED' ? 'IP BLOCKED' : 'BLOCK IP'}
              </button>
              <button onClick={() => showToast('Initiating deep trace. Awaiting proxy bounce...')} style={{ background: 'rgba(6,182,212,0.15)', border: '1px solid rgba(6,182,212,0.4)', color: '#06b6d4', padding: '8px', borderRadius: 6, cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>
                DEEP TRACE
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
