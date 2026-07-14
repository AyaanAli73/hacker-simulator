import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, Home, Shield, Lock, Search } from 'lucide-react';

const PEEK_PAGES = {
  'home': {
    title: 'FBI Secure Intranet',
    content: (
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center', justifyContent: 'center', height: '100%', opacity: 0.8 }}>
        <Shield size={64} color="#06b6d4" style={{ marginBottom: '16px' }} />
        <h1 style={{ fontSize: '24px', margin: 0 }}>NEXUS PORTAL</h1>
        <p style={{ textAlign: 'center', maxWidth: '400px', lineHeight: 1.5, color: '#94a3b8' }}>
          Welcome to the Secure Operations Portal. All traffic is monitored and encrypted via AES-256 military-grade encryption.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', width: '100%', maxWidth: '500px', marginTop: '20px' }}>
          <div style={{ background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.3)', padding: '16px', borderRadius: '8px', cursor: 'pointer' }}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#06b6d4' }}>Active Threats</h3>
            <span style={{ fontSize: '12px', color: '#94a3b8' }}>3 High Priority alerts</span>
          </div>
          <div style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', padding: '16px', borderRadius: '8px', cursor: 'pointer' }}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#10b981' }}>Intel Database</h3>
            <span style={{ fontSize: '12px', color: '#94a3b8' }}>14,923 Records Online</span>
          </div>
        </div>
      </div>
    )
  },
  'darkweb': {
    title: 'Hidden Service - The Silk Road V3',
    content: (
      <div style={{ padding: '24px', color: '#e2e8f0', background: 'rgba(0,0,0,0.4)', minHeight: '100%' }}>
        <h1 style={{ color: '#ef4444', borderBottom: '1px solid #ef4444', paddingBottom: '8px', margin: '0 0 16px 0' }}>// THE SHADOW MARKET</h1>
        <p style={{ color: '#94a3b8', fontSize: '13px' }}>Connected via 3 Onion routing nodes. Identity: HIDDEN.</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '24px' }}>
          {[1,2,3,4].map(i => (
            <div key={i} style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', borderLeft: '3px solid #ef4444' }}>
              <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>Zero-Day Exploit Bundle v{i}.0</div>
              <div style={{ fontSize: '11px', color: '#94a3b8', display: 'flex', justifyContent: 'space-between' }}>
                <span>Seller: ghost_protocol</span>
                <span style={{ color: '#10b981' }}>{i * 1.5} BTC</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  },
  '404': {
    title: '404 - Not Found',
    content: (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#64748b' }}>
        <Search size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
        <h2>404 - DNS Lookup Failed</h2>
        <p style={{ fontSize: '13px' }}>The requested server could not be found.</p>
      </div>
    )
  }
};

export const SecureBrowserApp: React.FC = () => {
  const [url, setUrl] = useState('https://nexus.fbi.gov/portal');
  const [inputUrl, setInputUrl] = useState('https://nexus.fbi.gov/portal');
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState<'home'|'darkweb'|'404'>('home');
  const [history, setHistory] = useState<string[]>(['https://nexus.fbi.gov/portal']);
  const [historyIndex, setHistoryIndex] = useState(0);

  const navigateTo = (newUrl: string) => {
    setIsLoading(true);
    setInputUrl(newUrl);
    
    setTimeout(() => {
      setUrl(newUrl);
      if (newUrl.includes('nexus.fbi.gov')) setPage('home');
      else if (newUrl.includes('.onion')) setPage('darkweb');
      else setPage('404');
      
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(newUrl);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
      
      setIsLoading(false);
    }, 800 + Math.random() * 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') navigateTo(inputUrl);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'transparent', color: '#e2e8f0', fontFamily: 'var(--font-ui)' }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(0,0,0,0.3)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            disabled={historyIndex === 0}
            onClick={() => { setHistoryIndex(historyIndex - 1); setUrl(history[historyIndex - 1]); setInputUrl(history[historyIndex - 1]); }}
            style={{ background: 'transparent', border: 'none', color: historyIndex === 0 ? '#475569' : '#e2e8f0', cursor: historyIndex === 0 ? 'default' : 'pointer' }}
          >
            <ArrowLeft size={18} />
          </button>
          <button 
            disabled={historyIndex === history.length - 1}
            onClick={() => { setHistoryIndex(historyIndex + 1); setUrl(history[historyIndex + 1]); setInputUrl(history[historyIndex + 1]); }}
            style={{ background: 'transparent', border: 'none', color: historyIndex === history.length - 1 ? '#475569' : '#e2e8f0', cursor: historyIndex === history.length - 1 ? 'default' : 'pointer' }}
          >
            <ArrowRight size={18} />
          </button>
          <button onClick={() => navigateTo(url)} style={{ background: 'transparent', border: 'none', color: '#e2e8f0', cursor: 'pointer' }}>
            <RotateCw size={18} className={isLoading ? 'spin-anim' : ''} />
          </button>
          <button onClick={() => navigateTo('https://nexus.fbi.gov/portal')} style={{ background: 'transparent', border: 'none', color: '#06b6d4', cursor: 'pointer', marginLeft: '4px' }}>
            <Home size={18} />
          </button>
        </div>

        {/* Address Bar */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', background: 'rgba(0,0,0,0.5)', borderRadius: '16px', padding: '6px 16px', border: '1px solid rgba(6,182,212,0.2)' }}>
          <Lock size={14} color={url.includes('.onion') ? '#ef4444' : '#10b981'} style={{ marginRight: '8px' }} />
          <input 
            type="text"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{ background: 'transparent', border: 'none', color: '#e2e8f0', outline: 'none', flex: 1, fontSize: '13px', fontFamily: 'var(--font-mono)' }}
          />
        </div>
      </div>

      {/* Bookmarks */}
      <div style={{ display: 'flex', gap: '16px', padding: '6px 16px', background: 'rgba(0,0,0,0.15)', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '11px', color: '#94a3b8' }}>
        <span onClick={() => navigateTo('https://nexus.fbi.gov/portal')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}><Shield size={12}/> NEXUS Core</span>
        <span onClick={() => navigateTo('http://shadowrq3t2y.onion')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}><Lock size={12}/> Shadow Market</span>
        <span onClick={() => navigateTo('https://global-threat-intel.gov')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}><Search size={12}/> Threat DB</span>
      </div>

      {/* Browser Content */}
      <div style={{ flex: 1, overflowY: 'auto', position: 'relative' }}>
        {isLoading ? (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.5)', zIndex: 10 }}>
            <div style={{ width: '40px', height: '40px', border: '3px solid rgba(6,182,212,0.2)', borderTopColor: '#06b6d4', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
          </div>
        ) : null}
        
        <style>{`
          @keyframes spin { 100% { transform: rotate(360deg); } }
          .spin-anim { animation: spin 1s linear infinite; }
        `}</style>
        
        {PEEK_PAGES[page].content}
      </div>
    </div>
  );
};
