import React, { useState, useEffect, useRef } from 'react';
import { Shield, Wifi, Battery, Volume2, Terminal, Database, Network, Video, Activity, Key, Code, Zap, Globe, Bluetooth, Check, ChevronRight, Bug, MapPin, Share2, Fingerprint, MessageSquare, FolderOpen, Radio, Unlock, Mic, Settings, PlaySquare, FileText, Hash } from 'lucide-react';
import { useWindowManager } from '../context/WindowManager';
import { TerminalApp } from '../apps/TerminalApp';
import { DatabaseApp } from '../apps/DatabaseApp';
import { NetworkMapApp } from '../apps/NetworkMapApp';
import { CCTVApp } from '../apps/CCTVApp';
import { TrafficApp } from '../apps/TrafficApp';
import { CrackerApp } from '../apps/CrackerApp';
import { CodeEditorApp } from '../apps/CodeEditorApp';
import { AttackSimApp } from '../apps/AttackSimApp';
import { ThreatMapApp } from '../apps/ThreatMapApp';
import { FirewallApp } from '../apps/FirewallApp';
import { ExploitScannerApp } from '../apps/ExploitScannerApp';
import { IPTrackerApp } from '../apps/IPTrackerApp';
import { NodeVisualizerApp } from '../apps/NodeVisualizerApp';
import { BioScannerApp } from '../apps/BioScannerApp';
import { SecureCommsApp } from '../apps/SecureCommsApp';
import { FileManagerApp } from '../apps/FileManagerApp';
import { SatelliteUplinkApp } from '../apps/SatelliteUplinkApp';
import { SignalDecryptorApp } from '../apps/SignalDecryptorApp';
import { AudioSurveillanceApp } from '../apps/AudioSurveillanceApp';
import { BitcoinMinerApp } from '../apps/BitcoinMinerApp';
import { SystemMonitorApp } from '../apps/SystemMonitorApp';
import { SecureBrowserApp } from '../apps/SecureBrowserApp';
import { SettingsApp } from '../apps/SettingsApp';
import { MediaPlayerApp } from '../apps/MediaPlayerApp';
import { NotesApp } from '../apps/NotesApp';
import { CryptoConverterApp } from '../apps/CryptoConverterApp';
export const Taskbar: React.FC = () => {
  const { windows, toggleWindow, openWindow } = useWindowManager();
  const [time, setTime] = useState<string>('');
  const [showStartMenu, setShowStartMenu] = useState(false);
  const [showQuickSettings, setShowQuickSettings] = useState(false);
  const [wifiEnabled, setWifiEnabled] = useState(true);
  const [btEnabled, setBtEnabled] = useState(false);

  const startMenuRef = useRef<HTMLDivElement>(null);
  const quickSettingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateTime = () => setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (startMenuRef.current && !startMenuRef.current.contains(e.target as Node)) {
        setShowStartMenu(false);
      }
      if (quickSettingsRef.current && !quickSettingsRef.current.contains(e.target as Node)) {
        setShowQuickSettings(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const launch = (id: string, title: string, Component: React.FC, icon: React.ReactNode) => {
    openWindow(id, title, Component, icon);
    setShowStartMenu(false);
  };

  const categories = [
    {
      name: 'SYSTEM TOOLS',
      icon: <Terminal size={18} />,
      items: [
        { id: 'terminal', title: 'SECURE_SHELL', component: TerminalApp, icon: <Terminal size={16}/>, label: 'Terminal', desc: 'Command Line Interface' },
        { id: 'editor', title: 'CODE_EDITOR', component: CodeEditorApp, icon: <Code size={16}/>, label: 'Code Editor', desc: 'Write Exploit Code' },
        { id: 'database', title: 'NEXUS_RECORDS', component: DatabaseApp, icon: <Database size={16}/>, label: 'Nexus DB', desc: 'Access Records' },
        { id: 'network', title: 'NET_TOPOLOGY', component: NetworkMapApp, icon: <Network size={16}/>, label: 'NetMap', desc: 'Node Topology' },
        { id: 'node_viz', title: 'NODE_VISUALIZER', component: NodeVisualizerApp, icon: <Share2 size={16}/>, label: 'Node Visualizer', desc: '3D Architecture' },
        { id: 'iptracker', title: 'IP_TRACKER', component: IPTrackerApp, icon: <MapPin size={16}/>, label: 'IP Tracker', desc: 'Trace Geolocation' },
        { id: 'miner', title: 'BTC_MINER', component: BitcoinMinerApp, icon: <Zap size={16}/>, label: 'Bitcoin Miner', desc: 'Crypto Farm' },
        { id: 'monitor', title: 'TASK_MGR', component: SystemMonitorApp, icon: <Activity size={16}/>, label: 'System Monitor', desc: 'Resource Usage' },
        { id: 'settings', title: 'CONTROL_PANEL', component: SettingsApp, icon: <Settings size={16}/>, label: 'Settings', desc: 'System Config' },
        { id: 'notes', title: 'AGENT_NOTES', component: NotesApp, icon: <FileText size={16}/>, label: 'Notepad', desc: 'Logbook' },
      ]
    },
    {
      name: 'ATTACK TOOLS',
      icon: <Zap size={18} />,
      items: [
        { id: 'attack', title: 'ATTACK_SIM', component: AttackSimApp, icon: <Zap size={16}/>, label: 'Attack Simulator', desc: 'Run Exploits' },
        { id: 'cracker', title: 'BRUTE_FORCE', component: CrackerApp, icon: <Key size={16}/>, label: 'Decrypter', desc: 'Password Cracker' },
        { id: 'exploit', title: 'EXPLOIT_SCAN', component: ExploitScannerApp, icon: <Bug size={16}/>, label: 'Exploit Scanner', desc: 'Scan for CVEs' },
        { id: 'decryptor', title: 'SIGNAL_DECRYPTOR', component: SignalDecryptorApp, icon: <Unlock size={16}/>, label: 'Signal Decryptor', desc: 'Crack Hashes' },
        { id: 'crypto', title: 'CRYPTO_TOOLKIT', component: CryptoConverterApp, icon: <Hash size={16}/>, label: 'Crypto Tools', desc: 'Hash & Encode' },
      ]
    },
    {
      name: 'SURVEILLANCE & DEFENSE',
      icon: <Globe size={18} />,
      items: [
        { id: 'threat', title: 'THREAT_MAP', component: ThreatMapApp, icon: <Globe size={16}/>, label: 'Global Threat Map', desc: '3D Intel' },
        { id: 'satellite', title: 'SATELLITE_UPLINK', component: SatelliteUplinkApp, icon: <Radio size={16}/>, label: 'Satellite Uplink', desc: 'Geo-Tracking' },
        { id: 'audio_surv', title: 'AUDIO_SURVEILLANCE', component: AudioSurveillanceApp, icon: <Mic size={16}/>, label: 'Audio Intercept', desc: 'SIGINT Audio' },
        { id: 'firewall', title: 'FIREWALL_MON', component: FirewallApp, icon: <Shield size={16}/>, label: 'Firewall Monitor', desc: 'Live Traffic' },
        { id: 'bio_scan', title: 'BIO_SCANNER', component: BioScannerApp, icon: <Fingerprint size={16}/>, label: 'Bio Scanner', desc: 'Target Match' },
        { id: 'secure_comms', title: 'SIGINT_INTERCEPTOR', component: SecureCommsApp, icon: <MessageSquare size={16}/>, label: 'Intercepted Comms', desc: 'Secure Messages' },
        { id: 'cctv', title: 'SURVEILLANCE_FEED', component: CCTVApp, icon: <Video size={16}/>, label: 'CCTV Viewer', desc: 'Live Feeds' },
        { id: 'file_manager', title: 'FILE_SYSTEM', component: FileManagerApp, icon: <FolderOpen size={16}/>, label: 'File System', desc: 'Encrypted Storage' },
        { id: 'browser', title: 'DARKWEB_EXPLORER', component: SecureBrowserApp, icon: <Globe size={16}/>, label: 'Browser', desc: 'Secure Web Access' },
        { id: 'media', title: 'MEDIA_PLAYER', component: MediaPlayerApp, icon: <PlaySquare size={16}/>, label: 'Media Player', desc: 'View Evidence' },
      ]
    }
  ];

  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    if (!showStartMenu) setActiveCategory(null);
  }, [showStartMenu]);

  return (
    <>
      <div className="os-taskbar">
        <div className="os-taskbar-left" style={{ position: 'relative' }}>
          <button
            className={`os-taskbar-btn os-taskbar-start ${showStartMenu ? 'active' : ''}`}
            onClick={(e) => { e.stopPropagation(); setShowStartMenu(!showStartMenu); setShowQuickSettings(false); }}
            title="Start"
          >
            <Shield size={20} color="#06b6d4" />
          </button>

          {showStartMenu && (
            <div className="os-start-menu" ref={startMenuRef} onMouseLeave={() => setActiveCategory(null)}>
              {categories.map(cat => (
                <div 
                  key={cat.name}
                  className="os-start-menu-category"
                  onMouseEnter={() => setActiveCategory(cat.name)}
                  onClick={() => setActiveCategory(activeCategory === cat.name ? null : cat.name)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    {cat.icon}
                    <span>{cat.name}</span>
                  </div>
                  <ChevronRight size={16} />
                  
                  {activeCategory === cat.name && (
                    <div className="os-start-submenu">
                      {cat.items.map(item => (
                        <div 
                          key={item.id} 
                          className="os-start-menu-item" 
                          onClick={(e) => { e.stopPropagation(); launch(item.id, item.title, item.component, item.icon); }}
                        >
                          <div className="os-start-menu-item-icon">{item.icon}</div>
                          <div className="os-start-menu-item-info">
                            <span className="os-start-menu-item-title">{item.label}</span>
                            <span className="os-start-menu-item-desc">{item.desc}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="os-taskbar-apps">
            {windows.map((w) => (
              <button
                key={w.id}
                className={`os-taskbar-btn ${!w.isMinimized ? 'active' : ''}`}
                onClick={() => toggleWindow(w.id)}
              >
                {w.icon && <span>{w.icon}</span>}
                <span style={{ fontSize: '12px' }}>{w.title}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="os-taskbar-right" style={{ position: 'relative' }}>
          <div 
            style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 8px', borderRadius: 6, cursor: 'pointer', background: showQuickSettings ? 'rgba(255,255,255,0.1)' : 'transparent', transition: '0.2s' }}
            onClick={(e) => { e.stopPropagation(); setShowQuickSettings(!showQuickSettings); setShowStartMenu(false); }}
          >
            <Wifi size={14} color={wifiEnabled ? '#e2e8f0' : '#64748b'} />
            <Bluetooth size={14} color={btEnabled ? '#e2e8f0' : '#64748b'} />
            <Volume2 size={14} />
            <Battery size={14} />
          </div>
          <div className="os-taskbar-time">{time}</div>

          {showQuickSettings && (
            <div className="os-quick-settings" ref={quickSettingsRef} style={{
              position: 'absolute', top: 'calc(100% + 4px)', right: 0, width: 320,
              background: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
              borderRadius: 12, padding: 16, display: 'flex', flexDirection: 'column', gap: 16,
              boxShadow: '0 15px 40px rgba(0,0,0,0.8), inset 0 0 20px rgba(255,255,255,0.03)',
              zIndex: 10000,
              animation: 'windowOpen 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
            }}>
              {/* Toggles */}
              <div style={{ display: 'flex', gap: 12 }}>
                <div 
                  style={{ flex: 1, background: wifiEnabled ? '#06b6d4' : 'rgba(255,255,255,0.1)', color: wifiEnabled ? '#000' : '#fff', padding: 12, borderRadius: 8, display: 'flex', flexDirection: 'column', gap: 8, cursor: 'pointer', transition: '0.2s' }}
                  onClick={() => setWifiEnabled(!wifiEnabled)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Wifi size={18} />
                    <ChevronRight size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>Wi-Fi</div>
                    <div style={{ fontSize: 11, opacity: 0.8 }}>{wifiEnabled ? 'FBI_SECURE_NET' : 'Off'}</div>
                  </div>
                </div>
                
                <div 
                  style={{ flex: 1, background: btEnabled ? '#3b82f6' : 'rgba(255,255,255,0.1)', color: btEnabled ? '#fff' : '#fff', padding: 12, borderRadius: 8, display: 'flex', flexDirection: 'column', gap: 8, cursor: 'pointer', transition: '0.2s' }}
                  onClick={() => setBtEnabled(!btEnabled)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Bluetooth size={18} />
                    <ChevronRight size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>Bluetooth</div>
                    <div style={{ fontSize: 11, opacity: 0.8 }}>{btEnabled ? 'Discoverable' : 'Off'}</div>
                  </div>
                </div>
              </div>

              {/* Volume Slider */}
              <div style={{ background: 'rgba(0,0,0,0.3)', padding: 12, borderRadius: 8, display: 'flex', alignItems: 'center', gap: 12 }}>
                <Volume2 size={16} color="#94a3b8" />
                <input type="range" min="0" max="100" defaultValue="70" style={{ flex: 1, height: 4, accentColor: '#06b6d4', cursor: 'pointer' }} />
              </div>

              {/* Available Networks */}
              {wifiEnabled && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#64748b', marginBottom: 4 }}>AVAILABLE NETWORKS</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(6,182,212,0.15)', borderRadius: 6, border: '1px solid rgba(6,182,212,0.3)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Wifi size={14} color="#06b6d4" />
                      <span style={{ fontSize: 12, fontWeight: 600, color: '#06b6d4' }}>FBI_SECURE_NET</span>
                    </div>
                    <Check size={14} color="#06b6d4" />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 6, opacity: 0.7 }}>
                    <Wifi size={14} />
                    <span style={{ fontSize: 12 }}>GUEST_WIFI_5G</span>
                    <Shield size={12} style={{ marginLeft: 'auto' }} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 6, opacity: 0.7 }}>
                    <Wifi size={14} />
                    <span style={{ fontSize: 12 }}>DIRECT-A8-HP</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};
