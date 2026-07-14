import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Network, Code, FolderOpen, Zap, Activity } from 'lucide-react';
import { useWindowManager } from '../context/WindowManager';
import { Window } from './Window';
import { TerminalApp } from '../apps/TerminalApp';
import { NetworkMapApp } from '../apps/NetworkMapApp';
import { CodeEditorApp } from '../apps/CodeEditorApp';
import { FileManagerApp } from '../apps/FileManagerApp';
import { AttackSimApp } from '../apps/AttackSimApp';
import { BitcoinMinerApp } from '../apps/BitcoinMinerApp';
import { SystemMonitorApp } from '../apps/SystemMonitorApp';
import { DesktopWidgets } from './DesktopWidgets';

const DESKTOP_ICONS_INITIAL = [
  { id: 'terminal', title: 'SECURE_SHELL', label: 'Terminal', component: TerminalApp, icon: <Terminal size={14} />, Icon: Terminal },
  { id: 'editor', title: 'CODE_EDITOR', label: 'Code Editor', component: CodeEditorApp, icon: <Code size={14} />, Icon: Code },
  { id: 'network', title: 'NET_TOPOLOGY', label: 'NetMap', component: NetworkMapApp, icon: <Network size={14} />, Icon: Network },
  { id: 'file_manager', title: 'FILE_SYSTEM', label: 'Files', component: FileManagerApp, icon: <FolderOpen size={14} />, Icon: FolderOpen },
  { id: 'miner', title: 'BTC_MINER', label: 'Miner', component: BitcoinMinerApp, icon: <Zap size={14} />, Icon: Zap },
  { id: 'monitor', title: 'TASK_MGR', label: 'Task Mgr', component: SystemMonitorApp, icon: <Activity size={14} />, Icon: Activity },
];

export const Desktop: React.FC = () => {
  const { windows, openWindow } = useWindowManager();
  const [contextMenu, setContextMenu] = useState<{ x: number, y: number, targetId?: string } | null>(null);

  const [desktopIcons, setDesktopIcons] = useState(() => 
    DESKTOP_ICONS_INITIAL.map((icon, i) => ({
      ...icon,
      x: 24 + Math.floor(i / 6) * 110,
      y: 24 + (i % 6) * 110,
    }))
  );

  const [draggingIcon, setDraggingIcon] = useState<string | null>(null);
  const dragRef = useRef<{ startX: number; startY: number; initX: number; initY: number } | null>(null);

  useEffect(() => {
    const handleClick = () => setContextMenu(null);
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  const handleDesktopContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const handleIconContextMenu = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ x: e.clientX, y: e.clientY, targetId: id });
  };

  const removeIcon = (id: string) => {
    setDesktopIcons(prev => prev.filter(i => i.id !== id));
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (draggingIcon && dragRef.current) {
        const dx = e.clientX - dragRef.current.startX;
        const dy = e.clientY - dragRef.current.startY;
        setDesktopIcons(prev => prev.map(icon => 
          icon.id === draggingIcon 
            ? { ...icon, x: Math.max(0, dragRef.current!.initX + dx), y: Math.max(0, dragRef.current!.initY + dy) }
            : icon
        ));
      }
    };
    const handleMouseUp = () => setDraggingIcon(null);

    if (draggingIcon) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [draggingIcon]);

  const launch = (id: string, title: string, Component: React.FC, icon: React.ReactNode) => {
    openWindow(id, title, Component, icon);
  };

  const getWindowSize = (id: string) => {
    switch (id) {
      case 'editor':
      case 'attack':
      case 'threat':
      case 'firewall':
      case 'exploit':
      case 'node_viz':
      case 'bio_scan':
      case 'secure_comms':
      case 'file_manager':
        return { w: 850, h: 520 };
      case 'iptracker':
        return { w: 750, h: 480 };
      default:
        return { w: 600, h: 400 };
    }
  };

  return (
    <div className="os-desktop" onContextMenu={handleDesktopContextMenu}>
      {contextMenu && (
        <div className="os-context-menu" style={{ left: contextMenu.x, top: contextMenu.y }}>
          {contextMenu.targetId ? (
            <div className="os-context-menu-item" style={{ color: '#ef4444' }} onClick={() => removeIcon(contextMenu.targetId!)}>Remove from Desktop</div>
          ) : (
            <>
              <div className="os-context-menu-item" onClick={() => launch('terminal', 'SECURE_SHELL', TerminalApp, <Terminal size={14} />)}>Open Terminal</div>
              <div className="os-context-menu-item" onClick={() => launch('editor', 'CODE_EDITOR', CodeEditorApp, <Code size={14} />)}>Open Code Editor</div>
              <div className="os-context-menu-item" onClick={() => launch('attack', 'ATTACK_SIM', AttackSimApp, <Zap size={14} />)}>Launch Attack Sim</div>
              <div className="os-context-menu-item" style={{ color: '#64748b' }}>System Properties</div>
            </>
          )}
        </div>
      )}
      
      <div className="os-desktop-icons-container">
        {desktopIcons.map(app => (
          <div
            key={app.id}
            className={`os-desktop-icon ${draggingIcon === app.id ? 'dragging' : ''}`}
            style={{ position: 'absolute', left: app.x, top: app.y }}
            onClick={() => launch(app.id, app.title, app.component, app.icon)}
            onContextMenu={(e) => handleIconContextMenu(e, app.id)}
            onMouseDown={(e) => {
              e.stopPropagation();
              setDraggingIcon(app.id);
              dragRef.current = { startX: e.clientX, startY: e.clientY, initX: app.x, initY: app.y };
            }}
          >
            <div className="os-desktop-icon-svg">
              <app.Icon size={32} />
            </div>
            <span className="os-desktop-icon-label">{app.label}</span>
          </div>
        ))}
      </div>
      
      <DesktopWidgets />
      
      {windows.map((w) => {
        const sz = getWindowSize(w.id);
        const Component = w.component as any;
        return (
          <Window key={w.id} id={w.id} title={w.title} initialWidth={sz.w} initialHeight={sz.h}>
            <Component appId={w.id} {...(w.props || {})} />
          </Window>
        );
      })}
    </div>
  );
};
