import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Database, Network, Video, Activity, Key, Code, Zap, Globe, Shield, Bug, MapPin, Radio, Unlock, Mic } from 'lucide-react';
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
import { SatelliteUplinkApp } from '../apps/SatelliteUplinkApp';
import { SignalDecryptorApp } from '../apps/SignalDecryptorApp';
import { AudioSurveillanceApp } from '../apps/AudioSurveillanceApp';

interface MenuItem {
  label: string;
  items: { label: string; id: string; title: string; component: React.FC; icon: React.ReactNode }[];
}

const MENUS: MenuItem[] = [
  {
    label: 'Tools',
    items: [
      { label: 'Terminal', id: 'terminal', title: 'SECURE_SHELL', component: TerminalApp, icon: <Terminal size={14} /> },
      { label: 'Code Editor', id: 'editor', title: 'CODE_EDITOR', component: CodeEditorApp, icon: <Code size={14} /> },
      { label: 'Nexus Database', id: 'database', title: 'NEXUS_RECORDS', component: DatabaseApp, icon: <Database size={14} /> },
      { label: 'Network Map', id: 'network', title: 'NET_TOPOLOGY', component: NetworkMapApp, icon: <Network size={14} /> },
      { label: 'Node Visualizer', id: 'node_viz', title: 'NODE_VISUALIZER', component: NodeVisualizerApp, icon: <Network size={14} /> },
      { label: 'IP Tracker', id: 'iptracker', title: 'IP_TRACKER', component: IPTrackerApp, icon: <MapPin size={14} /> },
    ],
  },
  {
    label: 'Attacks',
    items: [
      { label: 'Attack Simulator', id: 'attack', title: 'ATTACK_SIM', component: AttackSimApp, icon: <Zap size={14} /> },
      { label: 'Password Cracker', id: 'cracker', title: 'BRUTE_FORCE', component: CrackerApp, icon: <Key size={14} /> },
      { label: 'Exploit Scanner', id: 'exploit', title: 'EXPLOIT_SCAN', component: ExploitScannerApp, icon: <Bug size={14} /> },
      { label: 'Signal Decryptor', id: 'decryptor', title: 'SIGNAL_DECRYPTOR', component: SignalDecryptorApp, icon: <Unlock size={14} /> },
    ],
  },
  {
    label: 'Surveillance',
    items: [
      { label: 'Global Threat Map', id: 'threat', title: 'THREAT_MAP', component: ThreatMapApp, icon: <Globe size={14} /> },
      { label: 'Satellite Uplink', id: 'satellite', title: 'SATELLITE_UPLINK', component: SatelliteUplinkApp, icon: <Radio size={14} /> },
      { label: 'Audio Surveillance', id: 'audio_surv', title: 'AUDIO_SURVEILLANCE', component: AudioSurveillanceApp, icon: <Mic size={14} /> },
      { label: 'Bio Scanner', id: 'bio_scan', title: 'BIO_SCANNER', component: BioScannerApp, icon: <Globe size={14} /> },
      { label: 'Intercepted Comms', id: 'secure_comms', title: 'SIGINT_INTERCEPTOR', component: SecureCommsApp, icon: <Activity size={14} /> },
      { label: 'CCTV Viewer', id: 'cctv', title: 'SURVEILLANCE_FEED', component: CCTVApp, icon: <Video size={14} /> },
      { label: 'Packet Sniffer', id: 'traffic', title: 'TRAFFIC_ANALYZER', component: TrafficApp, icon: <Activity size={14} /> },
    ],
  },
  {
    label: 'Defense',
    items: [
      { label: 'Firewall Monitor', id: 'firewall', title: 'FIREWALL_MON', component: FirewallApp, icon: <Shield size={14} /> },
    ],
  },
];

export const TopMenuBar: React.FC = () => {
  const { openWindow } = useWindowManager();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMenuClick = (label: string) => {
    setOpenMenu(openMenu === label ? null : label);
  };

  const handleItemClick = (item: MenuItem['items'][0]) => {
    openWindow(item.id, item.title, item.component, item.icon);
    setOpenMenu(null);
  };

  return (
    <div className="top-menubar" ref={menuRef}>
      <div className="top-menubar-brand">
        <span className="top-menubar-logo">◆</span>
        <span>AGENT_OS</span>
      </div>
      {MENUS.map(menu => (
        <div key={menu.label} className="top-menu-wrapper">
          <button
            className={`top-menu-trigger ${openMenu === menu.label ? 'active' : ''}`}
            onClick={() => handleMenuClick(menu.label)}
          >
            {menu.label}
          </button>
          {openMenu === menu.label && (
            <div className="top-menu-dropdown">
              {menu.items.map(item => (
                <div
                  key={item.id}
                  className="top-menu-dropdown-item"
                  onClick={() => handleItemClick(item)}
                >
                  <span className="top-menu-dropdown-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
