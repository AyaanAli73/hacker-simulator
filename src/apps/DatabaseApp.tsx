import React, { useState } from 'react';
import { Search, Edit, Trash2 } from 'lucide-react';

const MOCK_RECORDS = [
  { id: '10992', name: 'John Doe', status: 'CLEARED', risk: 'LOW', lastSeen: '2026-07-10' },
  { id: '10993', name: 'Alice Smith', status: 'WATCHLIST', risk: 'MEDIUM', lastSeen: '2026-07-11' },
  { id: '10994', name: 'Robert Null', status: 'WANTED', risk: 'CRITICAL', lastSeen: '2026-07-12' },
  { id: '10995', name: 'Eve Hacker', status: 'INVESTIGATING', risk: 'HIGH', lastSeen: '2026-06-25' },
];

export const DatabaseApp: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(MOCK_RECORDS);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const handleSearch = () => {
    if (!query) {
      setResults(MOCK_RECORDS);
      return;
    }
    const q = query.toLowerCase();
    setResults(MOCK_RECORDS.filter(r => 
      r.name.toLowerCase().includes(q) || 
      r.id.includes(q) || 
      r.status.toLowerCase().includes(q)
    ));
  };

  const handleDelete = (id: string) => {
    setResults(results.filter(r => r.id !== id));
    showToast(`Record ${id} successfully deleted from database.`);
  };

  const handleEdit = (id: string) => {
    showToast(`Insufficient privileges to edit record ${id}. Requesting elevation...`);
  };

  return (
    <div className="os-database" style={{ position: 'relative' }}>
      {toast && (
        <div style={{ position: 'absolute', top: 16, right: 16, background: '#10b981', color: '#000', padding: '12px 16px', borderRadius: '4px', fontWeight: 'bold', zIndex: 10, animation: 'fadeIn 0.2s' }}>
          {toast}
        </div>
      )}

      <div className="os-db-search">
        <input 
          type="text" 
          placeholder="Enter ID, Name, or Status..." 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button onClick={handleSearch}>
          <Search size={16} />
        </button>
      </div>
      
      <table className="os-db-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Status</th>
            <th>Risk Level</th>
            <th>Last Seen</th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r) => (
            <tr key={r.id}>
              <td style={{ fontFamily: 'var(--font-mono)' }}>{r.id}</td>
              <td>{r.name}</td>
              <td style={{ 
                color: r.status === 'WANTED' ? '#ef4444' : r.status === 'WATCHLIST' ? '#f59e0b' : r.status === 'CLEARED' ? '#10b981' : '#38bdf8' 
              }}>
                {r.status}
              </td>
              <td>{r.risk}</td>
              <td style={{ fontFamily: 'var(--font-mono)' }}>{r.lastSeen}</td>
              <td style={{ textAlign: 'right' }}>
                <button onClick={() => handleEdit(r.id)} style={{ background: 'transparent', border: 'none', color: '#06b6d4', cursor: 'pointer', marginRight: '8px' }}>
                  <Edit size={14} />
                </button>
                <button onClick={() => handleDelete(r.id)} style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                  <Trash2 size={14} />
                </button>
              </td>
            </tr>
          ))}
          {results.length === 0 && (
            <tr>
              <td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                No records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
