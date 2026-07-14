import React, { useEffect, useState } from 'react';
import { Shield } from 'lucide-react';

const BOOT_LOGS = [
  { text: "AGENT_OS v9.4.2 [Kernel Build 4892.11]", status: "info" },
  { text: "[0x000000] INITIALIZING FIRMWARE INTERFACE...", status: "info" },
  { text: "[0x00A4F1] MOUNTING ENCRYPTED VOLUMES /dev/sda1...", status: "success" },
  { text: "[0x00B912] LOADING SECURE KERNEL MODULES", status: "info" },
  { text: "[0x00C114] CHECKING HARDWARE INTEGRITY...", status: "info" },
  { text: "CPU: AuthenticAMD Ryzen Threadripper PRO 7995WX", status: "success" },
  { text: "RAM: 262144 MB ECC DDR5 OK", status: "success" },
  { text: "[0x00D9F0] INITIALIZING CRYPTO CO-PROCESSOR...", status: "info" },
  { text: "RSA-4096 / AES-256-GCM / SHA-512 ENABLED", status: "success" },
  { text: "[0x00E2AA] ALLOCATING MEMORY PAGES (0x1000 - 0x9000)", status: "info" },
  { text: "[0x00F8B1] ESTABLISHING SECURE TUNNEL...", status: "info" },
  { text: "CONNECTION ROUTED THROUGH 7 PROXIES", status: "success" },
  { text: "[0x011A42] INITIATING ZERO-TRUST PROTOCOL", status: "info" },
  { text: "BYPASSING LOCAL FIREWALL RULES...", status: "warning" },
  { text: "ACCESS GRANTED. ENTERING KERNEL MODE.", status: "success" },
  { text: "SYSTEM READY.", status: "info" }
];

const SystemCore2D = () => (
  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
    <svg width="250" height="250" viewBox="0 0 200 200">
      <g className="animate-spin-slow" style={{ transformOrigin: 'center' }}>
        <circle cx="100" cy="100" r="90" fill="none" stroke="#06b6d4" strokeWidth="1" strokeDasharray="2 6" />
        <circle cx="100" cy="100" r="75" fill="none" stroke="#06b6d4" strokeWidth="2" strokeDasharray="20 10 5 10" />
      </g>
      <g className="animate-spin-reverse" style={{ transformOrigin: 'center' }}>
        <circle cx="100" cy="100" r="60" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="30 5" />
        <polygon points="100,50 143,125 57,125" fill="none" stroke="#06b6d4" strokeWidth="1" opacity="0.5" />
        <polygon points="100,150 57,75 143,75" fill="none" stroke="#06b6d4" strokeWidth="1" opacity="0.5" />
      </g>
      <circle cx="100" cy="100" r="20" fill="#06b6d4">
        <animate attributeName="opacity" values="0.8; 0.2; 0.8" dur="1s" repeatCount="indefinite" />
      </circle>
      <circle cx="100" cy="100" r="25" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 4">
        <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="2s" repeatCount="indefinite" />
      </circle>
    </svg>
    
    <style>{`
      .animate-spin-slow { animation: spin-slow 8s linear infinite; }
      .animate-spin-reverse { animation: spin-reverse 6s linear infinite; }
      @keyframes spin-slow { 100% { transform: rotate(360deg); } }
      @keyframes spin-reverse { 100% { transform: rotate(-360deg); } }
    `}</style>
  </div>
);

export const BootScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [logs, setLogs] = useState<typeof BOOT_LOGS>([]);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'drawing' | 'logging'>('drawing');
  
  useEffect(() => {
    if (phase === 'drawing') {
      const timer = setTimeout(() => {
        setPhase('logging');
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  useEffect(() => {
    if (phase !== 'logging') return;
    
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < BOOT_LOGS.length) {
        setLogs(prev => [...prev, BOOT_LOGS[currentIndex]]);
        setProgress(Math.floor(((currentIndex + 1) / BOOT_LOGS.length) * 100));
        currentIndex++;
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 600);
      }
    }, 50 + Math.random() * 80);
    return () => clearInterval(interval);
  }, [onComplete, phase]);

  return (
    <div className="boot-screen">
      <div className="boot-bg-glow" />
      <div className="boot-scan-line" />

      <div className="boot-content">
        {phase === 'drawing' ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', flexDirection: 'column', flex: 1 }}>
            <div style={{ width: '400px', height: '400px', position: 'relative' }}>
              <SystemCore2D />
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', boxShadow: 'inset 0 0 50px rgba(0,0,0,0.8)' }} />
            </div>
            <div style={{ color: '#06b6d4', marginTop: 20, fontFamily: 'monospace', fontSize: 18, letterSpacing: 4, opacity: 0.8, animation: 'blink 1.5s infinite' }}>
              INITIALIZING NEURAL CORE...
            </div>
          </div>
        ) : (
          <div className="boot-logs">
            <div className="boot-header-title">AGENT_OS BOOT SEQUENCE</div>
            {logs.map((log, i) => {
              if (!log || typeof log === 'string') return null;
              return (
                <div key={i} className="boot-log-line" style={{ animationDelay: `${i * 0.02}s` }}>
                  {log.text}
                  {log.status && (
                    <span style={{ 
                      color: log.status === 'success' ? '#10b981' : log.status === 'warning' ? '#ef4444' : '#06b6d4',
                      marginLeft: '8px',
                      fontWeight: 600
                    }}> 
                      [{log.status.toUpperCase()}]
                    </span>
                  )}
                </div>
              );
            })}
            
            {progress === 100 && (
              <div className="boot-log-line" style={{ color: '#10b981', marginTop: '20px' }}>
                BOOT SEQUENCE COMPLETE. HANDING OVER TO DISPLAY MANAGER...
              </div>
            )}
            <div className="boot-cursor">_</div>
          </div>
        )}

        <div className="boot-sidebar">
          <Shield size={56} className="boot-sidebar-icon" />
          <div>SYS_CORE_ID: 99x-ALPHA</div>
          <div>MEM_ALLOC: 100%</div>
          <div>NET_STATUS: SECURE</div>
          <div>DISK_IO: OPTIMAL</div>
          <div>THREAT_LVL: ZERO</div>
        </div>
      </div>

      <div className="boot-footer">
        <div className="boot-progress-label">LOADING MODULES: {progress}%</div>
        <div className="boot-progress-bar">
          <div className="boot-progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
};
