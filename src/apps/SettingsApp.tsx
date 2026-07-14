import React, { useState } from 'react';
import { Monitor, Palette, Network, Shield, Bell, HardDrive, Cpu, Terminal } from 'lucide-react';

export const SettingsApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState('system');

  const tabs = [
    { id: 'system', icon: <Monitor size={18}/>, label: 'System' },
    { id: 'personalization', icon: <Palette size={18}/>, label: 'Personalization' },
    { id: 'network', icon: <Network size={18}/>, label: 'Network & Security' },
    { id: 'updates', icon: <Shield size={18}/>, label: 'Updates' },
  ];

  return (
    <div style={{ display: 'flex', height: '100%', background: 'transparent', color: '#f8fafc', fontFamily: 'var(--font-ui)' }}>
      {/* Sidebar */}
      <div style={{ width: '220px', background: 'rgba(0,0,0,0.3)', borderRight: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '24px 16px', fontSize: '18px', fontWeight: 'bold', color: '#06b6d4', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <SettingsIcon />
          CONTROL PANEL
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '0 8px' }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 16px', borderRadius: '6px',
                background: activeTab === tab.id ? 'rgba(6,182,212,0.2)' : 'transparent',
                border: 'none', color: activeTab === tab.id ? '#fff' : '#94a3b8', cursor: 'pointer',
                textAlign: 'left', fontWeight: activeTab === tab.id ? 600 : 400, transition: '0.2s'
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '32px', overflowY: 'auto' }}>
        {activeTab === 'system' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h2 style={{ margin: 0, fontWeight: 300, fontSize: '24px' }}>System Information</h2>
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '24px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                <Monitor size={48} color="#06b6d4" />
                <div>
                  <div style={{ fontSize: '20px', fontWeight: 600 }}>NEXUS AGENT OS</div>
                  <div style={{ color: '#94a3b8' }}>Version 9.4.2-PRO (Build 22000.1)</div>
                </div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '12px', fontSize: '13px' }}>
                <div style={{ color: '#64748b' }}>Processor</div>
                <div>Quantum Neural Processor (256 Cores @ 8.5GHz)</div>
                <div style={{ color: '#64748b' }}>Installed RAM</div>
                <div>128.0 TB ECC Memory</div>
                <div style={{ color: '#64748b' }}>System Type</div>
                <div>1024-bit Operating System, x1024-based processor</div>
                <div style={{ color: '#64748b' }}>Clearance Level</div>
                <div style={{ color: '#ef4444', fontWeight: 'bold' }}>TOP SECRET // TS/SCI</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'personalization' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h2 style={{ margin: 0, fontWeight: 300, fontSize: '24px' }}>Personalization</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ margin: 0, fontSize: '16px', color: '#94a3b8' }}>Accent Color</h3>
              <div style={{ display: 'flex', gap: '12px' }}>
                {['#06b6d4', '#3b82f6', '#10b981', '#ef4444', '#f59e0b', '#8b5cf6'].map(color => (
                  <div key={color} style={{ width: '40px', height: '40px', borderRadius: '50%', background: color, cursor: 'pointer', border: color === '#06b6d4' ? '3px solid #fff' : '2px solid transparent' }} />
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
              <h3 style={{ margin: 0, fontSize: '16px', color: '#94a3b8' }}>Desktop Wallpaper</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                <div style={{ height: '100px', background: '#020617', border: '2px solid #06b6d4', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>FBI Logo</div>
                <div style={{ height: '100px', background: '#020617', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>World Map</div>
                <div style={{ height: '100px', background: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>Solid Pitch Black</div>
              </div>
            </div>
          </div>
        )}
        
        {(activeTab === 'network' || activeTab === 'updates') && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#64748b' }}>
            Module Restricted by Group Policy
          </div>
        )}
      </div>
    </div>
  );
};

const SettingsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"></circle>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
  </svg>
);
