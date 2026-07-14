import React, { useState } from 'react';
import { ArrowRightLeft, RefreshCw, Copy, Hash } from 'lucide-react';

export const CryptoConverterApp: React.FC = () => {
  const [input, setInput] = useState('AGENT_ID: 9402-ALPHA');
  const [mode, setMode] = useState<'b64_enc'|'b64_dec'|'hex_enc'|'hex_dec'>('b64_enc');
  const [output, setOutput] = useState('');

  const processConvert = () => {
    try {
      let res = '';
      if (mode === 'b64_enc') res = btoa(input);
      if (mode === 'b64_dec') res = atob(input);
      if (mode === 'hex_enc') res = input.split('').map(c => c.charCodeAt(0).toString(16).padStart(2, '0')).join(' ');
      if (mode === 'hex_dec') {
        const hex = input.replace(/\s/g, '');
        for (let i = 0; i < hex.length; i += 2) res += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
      }
      setOutput(res);
    } catch (e) {
      setOutput('ERROR: INVALID INPUT PAYLOAD');
    }
  };

  React.useEffect(() => { processConvert(); }, [input, mode]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'transparent', color: '#e2e8f0', fontFamily: 'var(--font-ui)' }}>
      <div style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Hash size={20} color="#06b6d4" />
        <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>Crypto ToolKit</h2>
      </div>

      <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Input */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 'bold' }}>INPUT DATA</label>
          <textarea 
            value={input} onChange={e => setInput(e.target.value)}
            style={{ width: '100%', height: '100px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', color: '#fff', padding: '12px', fontFamily: 'var(--font-mono)', fontSize: '13px', resize: 'none', outline: 'none' }}
          />
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <select 
            value={mode} onChange={e => setMode(e.target.value as any)}
            style={{ flex: 1, background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(6,182,212,0.3)', color: '#06b6d4', padding: '10px', borderRadius: '6px', outline: 'none', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            <option value="b64_enc">Base64 Encode</option>
            <option value="b64_dec">Base64 Decode</option>
            <option value="hex_enc">Hex Encode</option>
            <option value="hex_dec">Hex Decode</option>
          </select>
          <button style={{ padding: '10px', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '6px', color: '#fff', cursor: 'pointer' }} onClick={() => setInput(output)}>
            <ArrowRightLeft size={18} />
          </button>
        </div>

        {/* Output */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
          <label style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 'bold', display: 'flex', justifyContent: 'space-between' }}>
            OUTPUT DATA
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', color: '#06b6d4' }} onClick={() => navigator.clipboard.writeText(output)}>
              <Copy size={12} /> COPY
            </div>
          </label>
          <div style={{ flex: 1, background: 'rgba(6,182,212,0.05)', border: '1px solid rgba(6,182,212,0.2)', borderRadius: '6px', color: '#06b6d4', padding: '12px', fontFamily: 'var(--font-mono)', fontSize: '13px', overflowY: 'auto', wordBreak: 'break-all' }}>
            {output}
          </div>
        </div>

      </div>
    </div>
  );
};
