export const MOCK_CODES: Record<string, string> = {
  TerminalApp: `import React, { useState, useEffect, useRef, useCallback } from 'react';

const HACKER_CODE = \`
#include <linux/module.h>
#include <linux/kernel.h>
#include <linux/init.h>
#include <linux/syscalls.h>
#include <linux/delay.h>
#include <asm/paravirt.h>
#include <asm/processor.h>
#include <asm/uaccess.h>

#define MAX_PAYLOAD_SIZE 4096
#define MAGIC_SIG 0x1337BEEF

static unsigned long **sys_call_table;

unsigned long **find_sys_call_table(void) {
    unsigned long int offset = PAGE_OFFSET;
    unsigned long **sct;

    while (offset < ULLONG_MAX) {
        sct = (unsigned long **)offset;

        if (sct[__NR_close] == (unsigned long *) sys_close) {
            printk(KERN_INFO "Syscall table located at %p\\\\n", sct);
            return sct;
        }
        offset += sizeof(void *);
    }
    return NULL;
}

// Inject payload into target process memory space
void inject_payload(pid_t target_pid, void *payload) {
    struct task_struct *task;
    struct mm_struct *mm;
    unsigned long code_base;
    
    task = find_task_by_vpid(target_pid);
    if (!task) return;
    
    mm = get_task_mm(task);
    if (!mm) return;
    
    code_base = mm->mmap->vm_start;
    
    printk(KERN_INFO "Target acquired: %d, injecting at %lx\\\\n", target_pid, code_base);
    
    // Bypassing protections...
    write_cr0(read_cr0() & (~0x10000));
    copy_to_user((void *)code_base, payload, MAX_PAYLOAD_SIZE);
    write_cr0(read_cr0() | 0x10000);
    
    printk(KERN_INFO "Payload injected successfully.\\\\n");
}
\`;

export const TerminalApp: React.FC = () => {
  const [typedCode, setTypedCode] = useState<string>('AGENT_OS v4.2.1-PRO\\nSecure Connection Established.\\nType to initiate sequence...\\n\\n');
  const [codeIndex, setCodeIndex] = useState(0);
  const endRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'auto', block: 'nearest', inline: 'nearest' });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [typedCode]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Alt' || e.key === 'Control' || e.key === 'Meta' || e.key === 'Shift') return;
    e.preventDefault();

    setCodeIndex((prevIndex) => {
      const chunkLength = Math.floor(Math.random() * 5) + 3;
      let nextIndex = prevIndex + chunkLength;
      
      if (nextIndex >= HACKER_CODE.length) {
        nextIndex = 0;
      }

      const chunk = HACKER_CODE.substring(prevIndex, nextIndex);
      
      setTypedCode((prev) => {
        let newCode = prev + chunk;
        if (newCode.length > 5000) {
          newCode = newCode.substring(newCode.length - 3000);
        }
        return newCode;
      });
      
      return nextIndex;
    });
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  return (
    <div className="os-terminal">
      <div className="os-terminal-output" style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
        {typedCode}
        <span className="attack-cursor">_</span>
        <div ref={endRef} />
      </div>
    </div>
  );
};
`,
  NetworkMapApp: `import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Line, Sphere, Html } from '@react-three/drei';
import * as THREE from 'three';

const Nodes = () => {
  const points = useMemo(() => {
    const p = [];
    for (let i = 0; i < 50; i++) {
      p.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 15
        )
      );
    }
    return p;
  }, []);

  const lines = useMemo(() => {
    const l = [];
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        if (points[i].distanceTo(points[j]) < 4) {
          l.push([points[i], points[j]]);
        }
      }
    }
    return l;
  }, [points]);

  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshBasicMaterial color={i === 0 ? "#ff0000" : "#00ffff"} />
          {i === 0 && (
            <Html center position={[0, 0.4, 0]}>
              <div style={{ color: '#ff0000', fontFamily: 'monospace', fontSize: '10px', background: 'rgba(0,0,0,0.8)', padding: '2px' }}>
                TARGET_NODE_PRIME
              </div>
            </Html>
          )}
        </mesh>
      ))}
      {lines.map((l, i) => (
        <Line key={i} points={l} color="#0044ff" opacity={0.3} transparent />
      ))}
    </group>
  );
};

export const NetworkMapApp: React.FC = () => {
  return (
    <div style={{ width: '100%', height: '100%', background: '#000810' }}>
      <Canvas camera={{ position: [0, 0, 20] }}>
        <ambientLight intensity={0.5} />
        <Nodes />
        <OrbitControls enablePan={false} />
      </Canvas>
    </div>
  );
};
`,
  AttackSimApp: `import React, { useState, useEffect } from 'react';
import { Zap, ShieldAlert, Crosshair, ServerCrash, Activity } from 'lucide-react';

export const AttackSimApp: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const [activeNode, setActiveNode] = useState('NODE_UNDEFINED');
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const attackVectors = [
      'Initiating SYN flood on port 443...',
      'Bypassing IPS/IDS signatures...',
      'Deploying polymorphic payload...',
      'Injecting shellcode into memory...',
      'Escalating privileges via zero-day...',
      'Dumping SAM database hashes...',
      'Establishing reverse TCP shell...'
    ];
    
    let step = 0;
    const interval = setInterval(() => {
      if (step < attackVectors.length) {
        setLogs(prev => [...prev, \`[+\` + new Date().toISOString().substring(11,19) + \`] \` + attackVectors[step]]);
        setActiveNode('192.168.1.' + Math.floor(Math.random() * 255));
        setProgress(Math.floor(((step + 1) / attackVectors.length) * 100));
        step++;
      } else {
        setLogs(prev => [...prev, '[!] ROOT ACCESS GRANTED.']);
        setProgress(100);
        clearInterval(interval);
      }
    }, 1500);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#020617', color: '#10b981', padding: '16px', fontFamily: 'monospace' }}>
      <div style={{ borderBottom: '1px solid #10b981', paddingBottom: '10px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between' }}>
        <span><strong>TARGET:</strong> {activeNode}</span>
        <span><strong>STATUS:</strong> {progress === 100 ? 'COMPROMISED' : 'ATTACKING'}</span>
      </div>
      
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {logs.map((log, i) => (
          <div key={i} style={{ color: log.includes('ROOT') ? '#ef4444' : '#10b981' }}>{log}</div>
        ))}
      </div>
      
      <div style={{ marginTop: '16px', height: '10px', background: 'rgba(16, 185, 129, 0.2)', borderRadius: '4px', overflow: 'hidden' }}>
        <div style={{ width: \`\${progress}%\`, height: '100%', background: progress === 100 ? '#ef4444' : '#10b981', transition: 'width 0.3s ease' }} />
      </div>
    </div>
  );
};
`,
  FirewallApp: `import React, { useState, useEffect } from 'react';
import { Shield, ShieldAlert, Activity } from 'lucide-react';

export const FirewallApp: React.FC = () => {
  const [blocked, setBlocked] = useState<number>(1342);
  const [activeRules, setActiveRules] = useState<number>(45);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setBlocked(prev => prev + Math.floor(Math.random() * 5));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#020617', color: '#e2e8f0', padding: '20px' }}>
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#ef4444', borderBottom: '1px solid rgba(239, 68, 68, 0.3)', paddingBottom: '10px' }}>
        <Shield size={24} /> PERIMETER DEFENSE ACTIVE
      </h2>
      
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        <div style={{ flex: 1, background: 'rgba(0,0,0,0.5)', padding: '20px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ color: '#64748b', fontSize: '12px', marginBottom: '8px' }}>BLOCKED INTRUSIONS</div>
          <div style={{ fontSize: '32px', color: '#ef4444', fontWeight: 'bold' }}>{blocked.toLocaleString()}</div>
        </div>
        
        <div style={{ flex: 1, background: 'rgba(0,0,0,0.5)', padding: '20px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ color: '#64748b', fontSize: '12px', marginBottom: '8px' }}>ACTIVE RULES</div>
          <div style={{ fontSize: '32px', color: '#06b6d4', fontWeight: 'bold' }}>{activeRules}</div>
        </div>
      </div>
      
      <div style={{ marginTop: '30px', flex: 1 }}>
        <h3 style={{ fontSize: '14px', color: '#94a3b8', marginBottom: '10px' }}>RECENT ALERTS</h3>
        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '10px', borderRadius: '4px', borderLeft: '4px solid #ef4444', marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
          <span>SQL Injection Attempt</span>
          <span style={{ color: '#64748b' }}>192.168.1.45</span>
        </div>
        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '10px', borderRadius: '4px', borderLeft: '4px solid #f59e0b', marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
          <span>Port Scan Detected (NMAP)</span>
          <span style={{ color: '#64748b' }}>10.0.0.99</span>
        </div>
      </div>
    </div>
  );
};
`
};
