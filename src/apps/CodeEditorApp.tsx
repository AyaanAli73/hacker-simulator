import React, { useState, useEffect, useRef } from 'react';

const INITIAL_FILES = {
  'zero_day_scanner.py': `#!/usr/bin/env python3
# AGENT_OS Exploit Framework v5.0
import socket
import struct

def create_reverse_shell(port):
    payload = struct.pack('>HH', 0x4141, port)
    return payload

print("[+] System Ready")
`,
  'crypto_utils.py': `def encrypt(data, key):
    return data ^ key

def decrypt(data, key):
    return encrypt(data, key)
`,
  'config.yaml': `target: 10.0.0.254
port: 8443
mode: stealth
max_retries: 3
`
};

// Simple syntax highlight function
function highlightLine(line: string): React.ReactNode {
  if (!line) return <span> </span>; // empty line fix
  const parts: React.ReactNode[] = [];
  let key = 0;

  if (line.trimStart().startsWith('#') || line.trimStart().startsWith('//')) {
    return <span style={{ color: '#6b7280' }}>{line}</span>;
  }

  let remaining = line;
  const tokens: { text: string; color: string }[] = [];

  let i = 0;
  while (i < remaining.length) {
    if (remaining[i] === '"' || remaining[i] === "'") {
      const quote = remaining[i];
      let end = remaining.indexOf(quote, i + 1);
      if (end === -1) end = remaining.length - 1;
      tokens.push({ text: remaining.slice(i, end + 1), color: '#fbbf24' });
      i = end + 1;
      continue;
    }
    
    const rest = remaining.slice(i);
    const kwMatch = rest.match(/^(import|from|class|def|if|elif|else|return|self|True|False|None|print|and|or|not|in|for|while)\b/);
    if (kwMatch && (i === 0 || /\s/.test(remaining[i-1]))) {
      tokens.push({ text: kwMatch[1], color: '#c084fc' });
      i += kwMatch[1].length;
      continue;
    }

    const numMatch = rest.match(/^(0x[0-9a-fA-F]+|\d+)/);
    if (numMatch && (i === 0 || /[\s(,=+\-/>]/.test(remaining[i-1]))) {
      tokens.push({ text: numMatch[1], color: '#34d399' });
      i += numMatch[1].length;
      continue;
    }

    const funcMatch = rest.match(/^([a-zA-Z_]\w*)\(/);
    if (funcMatch) {
      tokens.push({ text: funcMatch[1], color: '#60a5fa' });
      i += funcMatch[1].length;
      continue;
    }

    tokens.push({ text: remaining[i], color: '#e2e8f0' });
    i++;
  }

  return tokens.map((t, idx) => (
    <span key={idx} style={{ color: t.color }}>{t.text}</span>
  ));
}

export const CodeEditorApp: React.FC = () => {
  const [files, setFiles] = useState<Record<string, string>>(INITIAL_FILES);
  const [activeFile, setActiveFile] = useState<string>('zero_day_scanner.py');
  
  const currentCode = files[activeFile];
  const lines = currentCode.split('\n');

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFiles(prev => ({ ...prev, [activeFile]: e.target.value }));
  };

  return (
    <div className="editor-app" style={{ display: 'flex', height: '100%', background: 'rgba(255,255,255,0.02)', fontFamily: 'var(--font-mono)' }}>
      {/* Sidebar */}
      <div className="editor-sidebar" style={{ width: '200px', background: 'transparent', borderRight: '1px solid #1e293b', padding: '16px 0', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '0 16px', fontSize: '10px', color: '#64748b', fontWeight: 'bold', marginBottom: '8px', letterSpacing: '1px' }}>EXPLORER</div>
        
        {Object.keys(files).map((fileName) => (
          <div
            key={fileName}
            onClick={() => setActiveFile(fileName)}
            style={{ 
              padding: '6px 16px', fontSize: '12px', cursor: 'pointer',
              background: activeFile === fileName ? 'rgba(6,182,212,0.1)' : 'transparent',
              color: activeFile === fileName ? '#06b6d4' : '#94a3b8',
              borderLeft: activeFile === fileName ? '2px solid #06b6d4' : '2px solid transparent'
            }}
          >
            {fileName}
          </div>
        ))}
      </div>

      {/* Main editor */}
      <div className="editor-main" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Tabs */}
        <div className="editor-tabs" style={{ display: 'flex', background: 'transparent', borderBottom: '1px solid #1e293b' }}>
          <div style={{ padding: '8px 16px', fontSize: '12px', color: '#e2e8f0', background: 'rgba(255,255,255,0.02)', borderTop: '2px solid #06b6d4' }}>
            {activeFile}
          </div>
        </div>

        {/* Code area container */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background: 'rgba(255,255,255,0.02)' }}>
          
          {/* Syntax Highlighted Underlay */}
          <div style={{ 
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
            padding: '16px', paddingLeft: '48px', overflow: 'hidden',
            fontFamily: 'var(--font-mono)', fontSize: '13px', lineHeight: '20px', whiteSpace: 'pre', pointerEvents: 'none'
          }}>
            {lines.map((line, i) => (
              <div key={i} style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '-36px', width: '24px', textAlign: 'right', color: '#475569', fontSize: '11px', userSelect: 'none' }}>
                  {i + 1}
                </span>
                {highlightLine(line)}
              </div>
            ))}
          </div>

          {/* Textarea Overlay */}
          <textarea
            value={currentCode}
            onChange={handleCodeChange}
            spellCheck={false}
            style={{
              position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
              padding: '16px', paddingLeft: '48px', margin: 0, border: 'none', outline: 'none',
              background: 'transparent', color: 'transparent', caretColor: '#e2e8f0',
              fontFamily: 'var(--font-mono)', fontSize: '13px', lineHeight: '20px',
              whiteSpace: 'pre', overflow: 'auto', resize: 'none'
            }}
          />
        </div>

        {/* Bottom status bar */}
        <div style={{ height: '24px', background: 'transparent', borderTop: '1px solid #1e293b', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 16px', fontSize: '11px', color: '#64748b', gap: '16px' }}>
          <span>{activeFile.endsWith('.py') ? 'Python' : 'YAML'}</span>
          <span>UTF-8</span>
          <span>Ln {lines.length}</span>
          <span style={{ color: '#10b981' }}>● Saved</span>
        </div>
      </div>
    </div>
  );
};
