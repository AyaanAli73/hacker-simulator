import React, { useState, useEffect } from 'react';

const CAMERAS = [
  { id: 1, name: 'CAM-01 (MAIN ENTRANCE)' },
  { id: 2, name: 'CAM-02 (SERVER ROOM)' },
  { id: 3, name: 'CAM-03 (LOBBY)' },
  { id: 4, name: 'CAM-04 (BACK ALLEY)' }
];

export const CCTVApp: React.FC = () => {
  const [staticOffset, setStaticOffset] = useState(0);
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [selectedCam, setSelectedCam] = useState<number | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setStaticOffset(Math.random() * 100);
      setTime(new Date().toLocaleTimeString());
    }, 100);
    return () => clearInterval(interval);
  }, []);

  if (selectedCam) {
    const cam = CAMERAS.find(c => c.id === selectedCam)!;
    return (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: 'rgba(0,0,0,0.3)', fontFamily: 'var(--font-mono)' }}>
        <div style={{ padding: '8px', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #333' }}>
          <button onClick={() => setSelectedCam(null)} style={{ background: '#333', color: '#fff', border: 'none', padding: '4px 12px', cursor: 'pointer' }}>BACK TO GRID</button>
        </div>
        <div className="cctv-feed" style={{ flex: 1, margin: '8px' }}>
          <div
            className="cctv-static"
            style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
              backgroundPosition: `${staticOffset}px ${staticOffset}px`
            }}
          />
          <div className="cctv-rec"><div className="cctv-rec-dot" />REC</div>
          <div className="cctv-label" style={{ fontSize: 24, bottom: 24, left: 24 }}>{cam.name} - ENHANCED VIEW</div>
          <div className="cctv-time" style={{ fontSize: 24, bottom: 24, right: 24 }}>{time}</div>
          <div className="cctv-scan-line" style={{ top: `${(staticOffset * 2) % 100}%` }} />
        </div>
      </div>
    );
  }

  return (
    <div className="cctv-grid">
      {CAMERAS.map(cam => (
        <div key={cam.id} className="cctv-feed" onClick={() => setSelectedCam(cam.id)} style={{ cursor: 'pointer' }}>
          <div
            className="cctv-static"
            style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
              backgroundPosition: `${staticOffset}px ${staticOffset}px`
            }}
          />
          <div className="cctv-rec">
            <div className="cctv-rec-dot" />
            REC
          </div>
          <div className="cctv-label">{cam.name}</div>
          <div className="cctv-time">{time}</div>
          <div className="cctv-scan-line" style={{ top: `${(staticOffset * 2) % 100}%` }} />
        </div>
      ))}
    </div>
  );
};
