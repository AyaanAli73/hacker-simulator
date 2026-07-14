import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Unlock, Lock, RadioTower } from 'lucide-react';
import { ScrambledText } from '../components/ScrambledText';
import { useWindowManager } from '../context/WindowManager';
import { DecryptionProcessApp } from './DecryptionProcessApp';

interface Message {
  id: string;
  sender: string;
  encrypted: string;
  decrypted: string;
  status: 'LOCKED' | 'DECRYPTING' | 'UNLOCKED';
  timestamp: string;
}

const generateGarbage = (length: number) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export const SecureCommsApp: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-1',
      sender: 'UNKNOWN_99A',
      encrypted: generateGarbage(45),
      decrypted: 'The package has been delivered to sector 4. Awaiting further instructions.',
      status: 'LOCKED',
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toLocaleTimeString()
    },
    {
      id: 'msg-2',
      sender: 'SYNDICATE_OP',
      encrypted: generateGarbage(60),
      decrypted: 'Burn the hard drives immediately. They are closing in on our location. DO NOT RESPOND.',
      status: 'LOCKED',
      timestamp: new Date(Date.now() - 1000 * 120).toLocaleTimeString()
    }
  ]);
  
  const [inputValue, setInputValue] = useState('');
  const [isScanning, setIsScanning] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const { openWindow } = useWindowManager();

  // Auto-scroll to bottom safely
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: 'AGENT_DELTA',
      encrypted: inputValue,
      decrypted: inputValue,
      status: 'UNLOCKED',
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');

    // Simulate bot reply
    setTimeout(() => {
      const botReplies = [
        "Message received. Proceed with caution.",
        "Awaiting further intel.",
        "Copy that. Initiating protocol shadow.",
        "Negative. Stand down."
      ];
      const reply = botReplies[Math.floor(Math.random() * botReplies.length)];
      
      setMessages(prev => [...prev, {
        id: `msg-${Date.now()}`,
        sender: 'COMMAND_CENTER',
        encrypted: generateGarbage(reply.length + 10),
        decrypted: reply,
        status: 'LOCKED',
        timestamp: new Date().toLocaleTimeString()
      }]);
    }, 2000);
  };

  // Simulate incoming messages
  useEffect(() => {
    const newMessages = [
      { sender: 'GHOST_PROTOCOL', text: 'Transfer 50 BTC to the provided address by 0400 hours.' },
      { sender: 'UNKNOWN_77B', text: 'Target acquired. Requesting authorization to engage.' },
      { sender: 'SYNDICATE_OP', text: 'Abort mission. Repeat, abort mission. Compromise detected.' }
    ];

    let messageIndex = 0;
    const interval = setInterval(() => {
      if (messageIndex < newMessages.length) {
        const newMsg = newMessages[messageIndex];
        setMessages(prev => [...prev, {
          id: `msg-${Date.now()}`,
          sender: newMsg.sender,
          encrypted: generateGarbage(newMsg.text.length + 10),
          decrypted: newMsg.text,
          status: 'LOCKED',
          timestamp: new Date().toLocaleTimeString()
        }]);
        messageIndex++;
      } else {
        clearInterval(interval);
      }
    }, 15000); // New message every 15s

    return () => clearInterval(interval);
  }, []);

  const handleDecrypt = (id: string) => {
    openWindow(`decrypt_${id}`, 'DECRYPTION_IN_PROGRESS', DecryptionProcessApp, <Unlock size={16} />);

    setMessages(prev => prev.map(msg => {
      if (msg.id === id) {
        return { ...msg, status: 'DECRYPTING' };
      }
      return msg;
    }));

    setTimeout(() => {
      setMessages(prev => prev.map(msg => {
        if (msg.id === id) {
          return { ...msg, status: 'UNLOCKED' };
        }
        return msg;
      }));
    }, 3000); // Takes 3 seconds to decrypt
  };

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: 'transparent', color: '#fff', fontFamily: 'var(--font-ui)' }}>
      {/* Header */}
      <div style={{ padding: '16px', background: 'rgba(15,23,42,0.9)', borderBottom: '1px solid rgba(16,185,129,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <RadioTower size={20} color="#10b981" />
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '14px', color: '#10b981', letterSpacing: '1px' }}>SIGINT_INTERCEPTOR</div>
            <div style={{ fontSize: '11px', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>Listening on encrypted frequencies...</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', background: 'rgba(16,185,129,0.1)', padding: '6px 12px', borderRadius: '4px', border: '1px solid rgba(16,185,129,0.2)' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981', animation: 'blink 1s infinite' }} />
          LIVE INTERCEPT
        </div>
      </div>

      {/* Messages Area */}
      <div ref={containerRef} style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px', background: 'radial-gradient(ellipse at center, rgba(16,185,129,0.03) 0%, transparent 70%)' }}>
        {messages.map(msg => (
          <div key={msg.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '80%', alignSelf: 'flex-start' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: '#64748b', fontFamily: 'var(--font-mono)' }}>
              <span style={{ color: '#06b6d4', fontWeight: 'bold' }}>{msg.sender}</span>
              <span>•</span>
              <span>{msg.timestamp}</span>
            </div>
            
            <div style={{ 
              background: msg.status === 'UNLOCKED' ? 'rgba(16,185,129,0.1)' : 'rgba(15,23,42,0.8)', 
              border: `1px solid ${msg.status === 'UNLOCKED' ? '#10b981' : 'rgba(51,65,85,0.8)'}`, 
              padding: '12px 16px', 
              borderRadius: '8px',
              borderTopLeftRadius: 0,
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {msg.status === 'LOCKED' && (
                <div style={{ color: '#ef4444', wordBreak: 'break-all', opacity: 0.8 }}>
                  {msg.encrypted}
                </div>
              )}
              {msg.status === 'DECRYPTING' && (
                <div style={{ color: '#06b6d4' }}>
                  <ScrambledText text={msg.decrypted} delay={0} duration={3000} />
                </div>
              )}
              {msg.status === 'UNLOCKED' && (
                <div style={{ color: '#10b981', lineHeight: '1.5' }}>
                  {msg.decrypted}
                </div>
              )}

              {/* Decrypt Button Overlay */}
              {msg.status === 'LOCKED' && (
                <button 
                  onClick={() => handleDecrypt(msg.id)}
                  style={{
                    position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                    background: 'transparent', border: '1px solid #ef4444', color: '#ef4444',
                    padding: '8px 16px', borderRadius: '4px', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold',
                    boxShadow: '0 0 15px rgba(239,68,68,0.2)'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
                  onMouseOut={(e) => e.currentTarget.style.background = '#020617'}
                >
                  <Lock size={14} /> DECRYPT
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div style={{ padding: '16px', background: 'rgba(15,23,42,0.9)', borderTop: '1px solid rgba(16,185,129,0.3)', display: 'flex', gap: '12px' }}>
        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Enter secure message..." 
          style={{ flex: 1, background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(16,185,129,0.3)', padding: '10px', borderRadius: '4px', color: '#10b981', outline: 'none', fontFamily: 'monospace', fontSize: '12px' }}
        />
        <button 
          onClick={handleSend}
          disabled={!inputValue.trim()}
          style={{ background: '#10b981', color: '#000', border: 'none', padding: '0 20px', borderRadius: '4px', cursor: inputValue.trim() ? 'pointer' : 'not-allowed', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}
        >
          TRANSMIT
        </button>
      </div>
    </div>
  );
};
