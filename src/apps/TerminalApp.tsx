import React, { useState, useEffect, useRef } from 'react';

type LogEntry = {
  text: string;
  type: 'command' | 'output' | 'error' | 'system';
};

export const TerminalApp: React.FC = () => {
  const [history, setHistory] = useState<LogEntry[]>([
    { text: 'AGENT_OS v9.4.2-PRO', type: 'system' },
    { text: 'Secure Connection Established.', type: 'system' },
    { text: 'Type "help" for a list of available commands.', type: 'system' }
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'auto' });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [history, input]);

  const processCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    setHistory(prev => [...prev, { text: `root@nexus:~# ${trimmed}`, type: 'command' }]);

    const args = trimmed.split(' ');
    const baseCmd = args[0].toLowerCase();

    setTimeout(() => {
      let output: LogEntry[] = [];
      switch (baseCmd) {
        case 'help':
          output = [
            { text: 'Available commands:', type: 'output' },
            { text: '  help       - Show this message', type: 'output' },
            { text: '  ping <ip>  - Send ICMP ECHO_REQUEST', type: 'output' },
            { text: '  scan       - Run nmap stealth scan', type: 'output' },
            { text: '  connect    - Establish secure SSH tunnel', type: 'output' },
            { text: '  whoami     - Print current user', type: 'output' },
            { text: '  clear      - Clear terminal screen', type: 'output' }
          ];
          break;
        case 'ping':
          const target = args[1] || '127.0.0.1';
          output = [
            { text: `PING ${target} 56(84) bytes of data.`, type: 'output' },
            { text: `64 bytes from ${target}: icmp_seq=1 ttl=64 time=14.2 ms`, type: 'output' },
            { text: `64 bytes from ${target}: icmp_seq=2 ttl=64 time=12.1 ms`, type: 'output' },
            { text: `64 bytes from ${target}: icmp_seq=3 ttl=64 time=13.4 ms`, type: 'output' }
          ];
          break;
        case 'scan':
          output = [
            { text: 'Starting Nmap 7.92 ( https://nmap.org )', type: 'system' },
            { text: 'Nmap scan report for target.local (10.0.0.45)', type: 'output' },
            { text: 'Host is up (0.011s latency).', type: 'output' },
            { text: 'Not shown: 996 closed tcp ports (reset)', type: 'output' },
            { text: 'PORT     STATE SERVICE', type: 'output' },
            { text: '22/tcp   open  ssh', type: 'output' },
            { text: '80/tcp   open  http', type: 'output' },
            { text: '443/tcp  open  https', type: 'output' },
            { text: '3306/tcp open  mysql', type: 'output' }
          ];
          break;
        case 'connect':
          const ip = args[1];
          if (!ip) {
            output = [{ text: 'Usage: connect <ip_address>', type: 'error' }];
          } else {
            output = [
              { text: `Attempting to tunnel into ${ip}...`, type: 'system' },
              { text: 'Bypassing firewall rules...', type: 'output' },
              { text: 'Injecting RSA key payload...', type: 'output' },
              { text: 'Connection Established. Root access granted.', type: 'system' }
            ];
          }
          break;
        case 'whoami':
          output = [{ text: 'root', type: 'output' }];
          break;
        case 'clear':
          setHistory([]);
          return;
        default:
          output = [{ text: `bash: ${baseCmd}: command not found`, type: 'error' }];
      }

      setHistory(prev => [...prev, ...output]);
    }, 400);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      processCommand(input);
      setInput('');
    }
  };

  return (
    <div className="os-terminal" style={{ 
      width: '100%', height: '100%', background: 'transparent', padding: '16px', 
      fontFamily: 'var(--font-mono)', fontSize: '13px', overflowY: 'auto', color: '#e2e8f0' 
    }} onClick={() => document.getElementById('terminal-input')?.focus()}>
      
      {history.map((log, i) => (
        <div key={i} style={{ 
          color: log.type === 'error' ? '#ef4444' : log.type === 'system' ? '#06b6d4' : log.type === 'command' ? '#10b981' : '#e2e8f0',
          marginBottom: '4px', whiteSpace: 'pre-wrap', wordBreak: 'break-all'
        }}>
          {log.text}
        </div>
      ))}
      
      <div style={{ display: 'flex', marginTop: '4px' }}>
        <span style={{ color: '#10b981', marginRight: '8px' }}>root@nexus:~#</span>
        <input 
          id="terminal-input"
          type="text" 
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          spellCheck={false}
          autoComplete="off"
          style={{
            flex: 1, background: 'transparent', border: 'none', color: '#e2e8f0',
            fontFamily: 'var(--font-mono)', fontSize: '14px', outline: 'none', caretColor: '#10b981'
          }}
        />
      </div>
      <div ref={endRef} style={{ height: 16 }} />
    </div>
  );
};
