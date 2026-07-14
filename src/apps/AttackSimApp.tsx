import React, { useState, useEffect, useRef } from 'react';

const ATTACK_SCRIPTS: Record<string, string[]> = {
  'DDoS Flood': [
    '[*] Initializing DDoS attack vector...',
    '[*] Spawning 500 zombie threads...',
    '[+] Thread pool ready. Target: 10.0.0.254:80',
    '[>] Sending SYN flood... 1,204 packets/s',
    '[>] Sending SYN flood... 14,502 packets/s',
    '[>] Sending SYN flood... 89,300 packets/s',
    '[!] Target response time: 2400ms (degraded)',
    '[!] Target response time: 8900ms (critical)',
    '[+] Target server is DOWN. Attack successful.',
  ],
  'SQL Injection': [
    "[*] Target: https://secure-bank.com/login",
    "[*] Testing for SQL injection vulnerabilities...",
    "[+] Parameter 'username' is injectable!",
    "[>] Payload: ' OR 1=1; --",
    "[+] Authentication bypassed.",
    "[>] Extracting database schema...",
    "[+] Found tables: users, accounts, transactions",
    "[>] Dumping users table...",
    "[+] admin:$2b$12$LJ3...hashed (bcrypt)",
    "[+] 2,847 records extracted.",
  ],
  'Keylogger Deploy': [
    '[*] Compiling keylogger payload...',
    '[+] Payload size: 4.2KB (stealth mode)',
    '[*] Injecting into svchost.exe...',
    '[+] Process injection successful.',
    '[*] Establishing covert channel on port 53...',
    '[+] DNS tunnel established.',
    '[>] Capturing keystrokes...',
    '[>] Captured: admin@corp.com / P@ssw0rd!',
    '[+] Credentials exfiltrated to C2 server.',
  ],
  'WiFi Crack': [
    '[*] Scanning nearby networks...',
    '[+] Found 8 access points.',
    '[*] Target: CORP_SECURE_5G (WPA2-PSK)',
    '[*] Capturing 4-way handshake...',
    '[+] Handshake captured!',
    '[*] Running dictionary attack (rockyou.txt)...',
    '[>] Tested 14,000 / 14,344,392 keys...',
    '[>] Tested 1,204,000 / 14,344,392 keys...',
    '[+] KEY FOUND: Summer2026!',
    '[+] Connected to CORP_SECURE_5G.',
  ],
  'Ransomware Sim': [
    '[*] Generating AES-256 encryption key...',
    '[+] Key: 0xA3F2...9C1B (stored on C2)',
    '[*] Scanning filesystem for targets...',
    '[+] Found 12,847 files across 3 drives.',
    '[>] Encrypting C:\\Users\\*.docx (1/12847)',
    '[>] Encrypting C:\\Users\\*.xlsx (500/12847)',
    '[>] Encrypting C:\\Users\\*.pdf (5000/12847)',
    '[+] All files encrypted.',
    '[*] Deploying ransom note...',
    '[+] RANSOM: 2.5 BTC to bc1q...unlock.',
  ],
};

export const AttackSimApp: React.FC = () => {
  const [selectedAttack, setSelectedAttack] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!running || !selectedAttack) return;
    const script = ATTACK_SCRIPTS[selectedAttack];
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < script.length) {
        setLogs(prev => [...prev, script[idx]]);
        idx++;
        if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
      } else {
        setRunning(false);
        clearInterval(interval);
      }
    }, 400 + Math.random() * 400);
    return () => clearInterval(interval);
  }, [running, selectedAttack]);

  const startAttack = (name: string) => {
    setSelectedAttack(name);
    setLogs([`[*] === ${name.toUpperCase()} MODULE LOADED ===`, '']);
    setRunning(true);
  };

  return (
    <div className="attack-app">
      <div className="attack-sidebar">
        <div className="attack-sidebar-title">ATTACK MODULES</div>
        {Object.keys(ATTACK_SCRIPTS).map(name => (
          <button
            key={name}
            className={`attack-module-btn ${selectedAttack === name ? 'active' : ''}`}
            onClick={() => !running && startAttack(name)}
            disabled={running}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="attack-output" ref={logRef}>
        {logs.length === 0 && (
          <div className="attack-placeholder">Select an attack module to begin…</div>
        )}
        {logs.map((line, i) => (
          <div
            key={i}
            className="attack-log-line"
            style={{
              color: line.startsWith('[+]') ? '#10b981' :
                     line.startsWith('[!]') ? '#ef4444' :
                     line.startsWith('[>]') ? '#fbbf24' :
                     line.startsWith('[*]') ? '#06b6d4' : '#94a3b8'
            }}
          >
            {line}
          </div>
        ))}
        {running && <div className="attack-cursor">_</div>}
      </div>
    </div>
  );
};
