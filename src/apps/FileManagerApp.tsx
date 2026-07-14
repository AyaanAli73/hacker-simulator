import React, { useState } from 'react';
import { Folder, FileText, FileCode, FileImage, ChevronRight, ChevronLeft, HardDrive, Search, Copy, Trash, Download } from 'lucide-react';
import { useWindowManager } from '../context/WindowManager';
import { CodeEditorApp } from './CodeEditorApp';

// Dynamically load all app source codes as raw text strings
const rawApps = import.meta.glob('../apps/*.tsx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const appFiles: FSEntry[] = Object.entries(rawApps).map(([path, content]) => {
  const fileName = path.split('/').pop() || 'Unknown.tsx';
  return {
    id: fileName,
    name: fileName,
    type: 'file',
    fileType: 'code',
    size: Math.max(1, Math.floor((content?.length || 0) / 1024)) + 'KB',
    date: '2026-07-14',
    content: content || 'Source code unavailable.'
  };
});

interface FSEntry {
  id: string;
  name: string;
  type: 'folder' | 'file';
  fileType?: 'text' | 'image' | 'binary' | 'code';
  size?: string;
  date?: string;
  content?: string;
  children?: FSEntry[];
}

const fileSystem: FSEntry = {
  id: 'root',
  name: 'OS_ROOT',
  type: 'folder',
  children: [
    {
      id: 'bin', name: 'bin', type: 'folder', date: '2026-07-14',
      children: [
        { id: 'bash', name: 'bash', type: 'file', fileType: 'binary', size: '1.2MB', date: '2025-10-01' },
        { id: 'syscore', name: 'syscore.exe', type: 'file', fileType: 'binary', size: '4.5MB', date: '2026-05-12' },
      ]
    },
    {
      id: 'payloads', name: 'payloads', type: 'folder', date: '2026-07-12',
      children: [
        { id: 'ransom', name: 'ransom_v2.py', type: 'file', fileType: 'code', size: '12KB', date: '2026-07-10', content: 'def encrypt(data):\n  # Advanced AES encryption\n  return [x ^ 0xFF for x in data]\n\nprint("Target locked.")' },
        { id: 'exploit', name: 'zero_click.sh', type: 'file', fileType: 'code', size: '34KB', date: '2026-07-12', content: '#!/bin/bash\n# Bypassing DEP and ASLR...\necho "Payload injected successfully into kernel memory."' },
      ]
    },
    {
      id: 'intercepts', name: 'intercepts', type: 'folder', date: '2026-07-14',
      children: [
        { id: 'log1', name: 'comms_alpha.log', type: 'file', fileType: 'text', size: '2KB', date: '2026-07-14', content: '[14:02:00] NODE_A: Transfer 50 BTC.\n[14:02:15] NODE_B: Acknowledged.' },
        { id: 'target_img', name: 'target_blueprint.png', type: 'file', fileType: 'image', size: '2.1MB', date: '2026-07-13' },
      ]
    },
    {
      id: 'sys', name: 'sys', type: 'folder', date: '2024-01-01',
      children: [
        { id: 'kernel', name: 'kernel.sys', type: 'file', fileType: 'binary', size: '8.1MB', date: '2024-01-01' },
      ]
    },
    {
      id: 'src', name: 'src', type: 'folder', date: '2026-07-14',
      children: [
        {
          id: 'apps', name: 'apps', type: 'folder', date: '2026-07-14',
          children: appFiles
        }
      ]
    },
    { id: 'readme', name: 'README.txt', type: 'file', fileType: 'text', size: '1KB', date: '2026-07-14', content: 'Welcome to AGENT_OS File System.\nAuthorized personnel only.' }
  ]
};

export const FileManagerApp: React.FC = () => {
  const { openWindow } = useWindowManager();
  const [currentPath, setCurrentPath] = useState<FSEntry[]>([fileSystem]);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const handleAction = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const currentFolder = currentPath[currentPath.length - 1];

  const handleOpen = (entry: FSEntry) => {
    if (entry.type === 'folder') {
      setCurrentPath(prev => [...prev, entry]);
    } else {
      if (entry.fileType === 'code' || entry.fileType === 'text') {
        openWindow(
          `editor_${entry.id}`, 
          `Editing: ${entry.name}`, 
          CodeEditorApp, 
          <FileCode size={14} />, 
          { initialCode: entry.content || 'File is empty.', fileName: entry.name }
        );
      } else {
        alert(`Cannot open ${entry.fileType} files directly in this version.`);
      }
    }
  };

  const handleNavigateUp = () => {
    if (currentPath.length > 1) {
      setCurrentPath(prev => prev.slice(0, -1));
    }
  };

  const navigateToCrumb = (index: number) => {
    setCurrentPath(prev => prev.slice(0, index + 1));
  };

  const getIcon = (entry: FSEntry) => {
    if (entry.type === 'folder') return <Folder size={20} color="#06b6d4" fill="rgba(6,182,212,0.2)" />;
    if (entry.fileType === 'code') return <FileCode size={20} color="#10b981" />;
    if (entry.fileType === 'image') return <FileImage size={20} color="#a855f7" />;
    if (entry.fileType === 'binary') return <FileCode size={20} color="#ef4444" />;
    return <FileText size={20} color="#cbd5e1" />;
  };

  const displayFiles = currentFolder.children?.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase())) || [];

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#020617', color: '#e2e8f0', fontFamily: 'var(--font-ui)' }}>
      {/* Toast Notification */}
      {toast && (
        <div style={{ position: 'absolute', bottom: 30, right: 16, background: '#10b981', color: '#000', padding: '8px 16px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold', zIndex: 50, animation: 'fadeIn 0.2s' }}>
          {toast}
        </div>
      )}

      {/* Top Navigation Bar */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', background: 'rgba(15, 23, 42, 0.8)', borderBottom: '1px solid rgba(6,182,212,0.2)', gap: '16px' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            onClick={handleNavigateUp} 
            disabled={currentPath.length === 1}
            style={{ background: 'transparent', border: 'none', color: currentPath.length === 1 ? '#475569' : '#06b6d4', cursor: currentPath.length === 1 ? 'default' : 'pointer' }}
          >
            <ChevronLeft size={20} />
          </button>
          <button style={{ background: 'transparent', border: 'none', color: '#475569', cursor: 'default' }}>
            <ChevronRight size={20} />
          </button>
        </div>
        
        {/* Breadcrumbs */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(0,0,0,0.3)', padding: '6px 12px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.05)', fontSize: '13px' }}>
          <HardDrive size={14} color="#64748b" />
          {currentPath.map((crumb, index) => (
            <React.Fragment key={crumb.id}>
              {index > 0 && <span style={{ color: '#475569' }}>/</span>}
              <span 
                onClick={() => navigateToCrumb(index)}
                style={{ cursor: 'pointer', color: index === currentPath.length - 1 ? '#fff' : '#94a3b8' }}
                onMouseOver={e => e.currentTarget.style.color = '#06b6d4'}
                onMouseOut={e => e.currentTarget.style.color = index === currentPath.length - 1 ? '#fff' : '#94a3b8'}
              >
                {crumb.name}
              </span>
            </React.Fragment>
          ))}
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => handleAction('Copying selection to clipboard...')} style={{ background: 'transparent', border: '1px solid rgba(6,182,212,0.3)', color: '#06b6d4', padding: '6px 10px', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
            <Copy size={14} /> Copy
          </button>
          <button onClick={() => handleAction('Preparing secure download...')} style={{ background: 'transparent', border: '1px solid rgba(16,185,129,0.3)', color: '#10b981', padding: '6px 10px', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
            <Download size={14} /> Download
          </button>
          <button onClick={() => handleAction('Item permanently shredded.')} style={{ background: 'transparent', border: '1px solid rgba(239,68,68,0.3)', color: '#ef4444', padding: '6px 10px', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
            <Trash size={14} /> Delete
          </button>
        </div>

        {/* Search */}
        <div style={{ position: 'relative', width: '200px' }}>
          <Search size={14} color="#64748b" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
          <input 
            type="text" 
            placeholder="Search..." 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{ width: '100%', padding: '6px 10px 6px 30px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '6px', color: '#fff', fontSize: '13px', outline: 'none' }} 
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Sidebar */}
        <div style={{ width: '200px', borderRight: '1px solid rgba(6,182,212,0.1)', background: 'rgba(15, 23, 42, 0.4)', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 'bold', letterSpacing: '1px' }}>QUICK ACCESS</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: '#06b6d4' }} onClick={() => navigateToCrumb(0)}>
              <HardDrive size={16} /> Root Drive
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: '#94a3b8' }}>
              <Folder size={16} /> Documents
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: '#94a3b8' }}>
              <Folder size={16} /> Downloads
            </div>
          </div>
        </div>

        {/* File List */}
        <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
          {displayFiles.length === 0 ? (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: '#64748b', fontSize: '14px' }}>
              This folder is empty.
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '16px' }}>
              {displayFiles.map(file => (
                <div 
                  key={file.id} 
                  onDoubleClick={() => handleOpen(file)}
                  style={{ 
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', 
                    padding: '16px 8px', borderRadius: '8px', cursor: 'pointer', 
                    border: '1px solid transparent', transition: 'all 0.1s' 
                  }}
                  onMouseOver={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.border = '1px solid rgba(6,182,212,0.2)'; }}
                  onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.border = '1px solid transparent'; }}
                >
                  {getIcon(file)}
                  <div style={{ textAlign: 'center', wordBreak: 'break-word', fontSize: '12px' }}>{file.name}</div>
                  {file.type === 'file' && <div style={{ fontSize: '10px', color: '#64748b' }}>{file.size}</div>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      {/* Status Bar */}
      <div style={{ padding: '4px 16px', background: 'transparent', borderTop: '1px solid rgba(6,182,212,0.2)', fontSize: '11px', color: '#64748b', display: 'flex', justifyContent: 'space-between' }}>
        <div>{currentFolder.children?.length || 0} items</div>
        <div>Encrypted Volume [NTFS-X]</div>
      </div>
    </div>
  );
};
