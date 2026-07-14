import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Video } from 'lucide-react';

export const MediaPlayerApp: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(p => {
          if (p >= 100) { setIsPlaying(false); return 0; }
          return p + 0.5;
        });
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'transparent', color: '#fff', fontFamily: 'var(--font-ui)' }}>
      {/* Video Area (Fake Feed) */}
      <div style={{ flex: 1, background: '#000', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        {isPlaying ? (
          <div style={{ position: 'absolute', inset: 0, opacity: 0.6, background: 'linear-gradient(45deg, rgba(6,182,212,0.1), rgba(16,185,129,0.1))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: '100%', height: '100%', backgroundImage: 'url("https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1000&auto=format&fit=crop")', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'grayscale(100%) contrast(120%)' }} />
            <div style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(239,68,68,0.8)', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff', animation: 'blink 1s infinite' }} /> REC
            </div>
            <div style={{ position: 'absolute', bottom: 16, left: 16, fontFamily: 'monospace', fontSize: '12px', color: '#06b6d4', textShadow: '0 1px 2px #000' }}>
              CAM_04 // SECTOR_G // {new Date().toISOString()}
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', color: '#64748b' }}>
            <Video size={48} opacity={0.5} />
            <div>NO SIGNAL</div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div style={{ height: '80px', background: 'rgba(0,0,0,0.6)', borderTop: '1px solid rgba(255,255,255,0.1)', padding: '0 24px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        
        {/* Progress Bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <span style={{ fontSize: '11px', fontFamily: 'monospace', color: '#94a3b8' }}>00:{Math.floor(progress).toString().padStart(2, '0')}</span>
          <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', cursor: 'pointer', position: 'relative' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${progress}%`, background: '#06b6d4', borderRadius: '2px' }} />
          </div>
          <span style={{ fontSize: '11px', fontFamily: 'monospace', color: '#94a3b8' }}>00:59</span>
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button style={{ background: 'transparent', border: 'none', color: '#e2e8f0', cursor: 'pointer' }}><SkipBack size={20} /></button>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#fff', color: '#000', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} style={{ marginLeft: '2px' }} />}
            </button>
            <button style={{ background: 'transparent', border: 'none', color: '#e2e8f0', cursor: 'pointer' }}><SkipForward size={20} /></button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Volume2 size={16} color="#94a3b8" />
            <input type="range" defaultValue={80} style={{ width: '80px', height: '4px', accentColor: '#06b6d4' }} />
          </div>
        </div>
      </div>
    </div>
  );
};
