import React, { useState } from 'react';
import { Save, Trash2, FileText, Download } from 'lucide-react';

export const NotesApp: React.FC = () => {
  const [text, setText] = useState('// TOP SECRET INTEL SUMMARY\n// DO NOT DISTRIBUTE\n\n- Target identified at 34.0522° N, 118.2437° W\n- Communications intercepted on port 443\n- Proceed with operation "Midnight Echo"');
  const [isSaved, setIsSaved] = useState(true);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    setIsSaved(false);
  };

  const handleSave = () => {
    setIsSaved(true);
    // Fake save effect
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'transparent', color: '#e2e8f0', fontFamily: 'var(--font-ui)' }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: 'rgba(0,0,0,0.3)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <button 
          onClick={handleSave}
          style={{ display: 'flex', alignItems: 'center', gap: '6px', background: isSaved ? 'rgba(255,255,255,0.1)' : '#10b981', color: '#fff', padding: '6px 12px', borderRadius: '4px', border: 'none', cursor: 'pointer', transition: '0.2s', fontSize: '12px', fontWeight: 'bold' }}
        >
          <Save size={14} />
          {isSaved ? 'SAVED' : 'SAVE TO SERVER'}
        </button>
        <button 
          onClick={() => {setText(''); setIsSaved(false);}}
          style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(239,68,68,0.1)', color: '#ef4444', padding: '6px 12px', borderRadius: '4px', border: '1px solid rgba(239,68,68,0.2)', cursor: 'pointer', fontSize: '12px' }}
        >
          <Trash2 size={14} />
          CLEAR
        </button>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: '11px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <FileText size={12} /> {text.length} chars
        </span>
      </div>

      {/* Editor */}
      <textarea
        value={text}
        onChange={handleTextChange}
        spellCheck={false}
        placeholder="Enter case notes here..."
        style={{
          flex: 1, background: 'rgba(0,0,0,0.15)', border: 'none', color: '#f8fafc', padding: '16px',
          fontFamily: 'var(--font-mono)', fontSize: '13px', lineHeight: 1.6, outline: 'none', resize: 'none'
        }}
      />
    </div>
  );
};
