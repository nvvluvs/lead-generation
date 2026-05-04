'use client';
import { useState, useMemo } from 'react';
import { mockLeads } from '../../lib/data';

function ScoreBadge({ score }) {
  const color = score >= 80 ? '#16a34a' : score >= 60 ? '#c9a84c' : '#dc2626';
  const bg = score >= 80 ? '#f0fdf4' : score >= 60 ? '#fdf8ec' : '#fef3f2';
  return <span className="score-badge" style={{ background: bg, color }}>{score}</span>;
}

function StatusPill({ status }) {
  const map = {
    new: { label: 'New', color: '#6b7a93', bg: '#f0f1f5' },
    contacted: { label: 'Contacted', color: '#2563eb', bg: '#eff6ff' },
    replied: { label: 'Replied', color: '#7c3aed', bg: '#f5f3ff' },
    meeting: { label: 'Meeting', color: '#c9a84c', bg: '#fdf8ec' },
    converted: { label: 'Converted', color: '#16a34a', bg: '#f0fdf4' },
  };
  const s = map[status] || map.new;
  return (
    <span className="status-pill" style={{ background: s.bg, color: s.color }}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: s.color, display: 'block' }} />
      {s.label}
    </span>
  );
}

const practices = ['All', 'Corporate', 'IP Law', 'Startup Law', 'Criminal', 'Civil', 'Family Law', 'General'];
const statuses = ['All', 'new', 'contacted', 'replied', 'meeting', 'converted'];
const segments = ['All', 'Senior Advocate', 'Solo Advocate', 'Partner', 'Associate', 'LLB Student'];

export default function LeadsPage() {
  const [search, setSearch] = useState('');
  const [practice, setPractice] = useState('All');
  const [status, setStatus] = useState('All');
  const [segment, setSegment] = useState('All');
  const [sort, setSort] = useState({ col: 'score', dir: 'desc' });
  const [selected, setSelected] = useState(new Set());

  const filtered = useMemo(() => {
    let data = mockLeads.filter(l => {
      if (search && !`${l.name} ${l.city} ${l.email} ${l.practice}`.toLowerCase().includes(search.toLowerCase())) return false;
      if (practice !== 'All' && l.practice !== practice) return false;
      if (status !== 'All' && l.status !== status) return false;
      if (segment !== 'All' && l.role !== segment) return false;
      return true;
    });
    data = [...data].sort((a, b) => {
      let va = a[sort.col], vb = b[sort.col];
      if (sort.dir === 'asc') return va > vb ? 1 : -1;
      return va < vb ? 1 : -1;
    });
    return data;
  }, [search, practice, status, segment, sort]);

  const toggleSelect = (id) => {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  };

  const toggleAll = () => {
    if (selected.size === filtered.length) setSelected(new Set());
    else setSelected(new Set(filtered.map(l => l.id)));
  };

  const sortBy = (col) => {
    setSort(s => ({ col, dir: s.col === col && s.dir === 'asc' ? 'desc' : 'asc' }));
  };

  return (
    <div style={{ padding: '32px 36px', maxWidth: 1100 }}>
      {/* Header */}
      <div className="fade-up fade-up-1" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 26, fontWeight: 600, color: '#1a1814', margin: 0 }}>All Leads</h1>
            <p style={{ fontSize: 13.5, color: '#7a776e', margin: '4px 0 0' }}>{filtered.length} leads · updated 2 min ago</p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {selected.size > 0 && (
              <button style={{ padding: '8px 14px', borderRadius: 8, background: 'var(--navy)', color: '#fff', border: 'none', fontSize: 12.5, fontWeight: 500, cursor: 'pointer' }}>
                Send sequence ({selected.size})
              </button>
            )}
            <button style={{ padding: '8px 14px', borderRadius: 8, background: 'var(--gold)', color: '#fff', border: 'none', fontSize: 12.5, fontWeight: 500, cursor: 'pointer' }}>
              + Import leads
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="fade-up fade-up-2" style={{ background: '#fff', borderRadius: 12, padding: '16px 20px', border: '1px solid #eceae4', marginBottom: 16, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
          <svg style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', width: 14, height: 14, color: '#9d9a90' }} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="6.5" cy="6.5" r="4.5"/><path d="m10 10 3.5 3.5"/>
          </svg>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search name, city, email..."
            style={{ width: '100%', paddingLeft: 30, paddingRight: 10, height: 34, border: '1px solid #eceae4', borderRadius: 7, fontSize: 13, outline: 'none', background: '#faf9f6', color: '#1a1814' }}
          />
        </div>
        {[
          { label: 'Practice', options: practices, val: practice, set: setPractice },
          { label: 'Status', options: statuses, val: status, set: setStatus },
          { label: 'Role', options: segments, val: segment, set: setSegment },
        ].map(f => (
          <select key={f.label} value={f.val} onChange={e => f.set(e.target.value)}
            style={{ height: 34, border: '1px solid #eceae4', borderRadius: 7, fontSize: 13, padding: '0 10px', background: '#faf9f6', color: '#1a1814', cursor: 'pointer', outline: 'none' }}>
            {f.options.map(o => <option key={o}>{o}</option>)}
          </select>
        ))}
        {(search || practice !== 'All' || status !== 'All' || segment !== 'All') && (
          <button onClick={() => { setSearch(''); setPractice('All'); setStatus('All'); setSegment('All'); }}
            style={{ fontSize: 12, color: '#9d9a90', background: 'none', border: 'none', cursor: 'pointer', padding: '0 4px' }}>
            Clear filters
          </button>
        )}
      </div>

      {/* Table */}
      <div className="fade-up fade-up-3" style={{ background: '#fff', borderRadius: 12, border: '1px solid #eceae4', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
          <thead>
            <tr style={{ background: '#faf9f6', borderBottom: '1px solid #eceae4' }}>
              <th style={{ padding: '10px 16px', textAlign: 'left', width: 36 }}>
                <input type="checkbox" checked={selected.size === filtered.length && filtered.length > 0} onChange={toggleAll}
                  style={{ cursor: 'pointer', accentColor: 'var(--navy)' }} />
              </th>
              {[['name', 'Name'], ['role', 'Role'], ['city', 'City'], ['practice', 'Practice'], ['score', 'Score'], ['source', 'Source'], ['status', 'Status']].map(([col, label]) => (
                <th key={col} onClick={() => sortBy(col)} style={{ textAlign: 'left', padding: '10px 14px', color: '#9d9a90', fontWeight: 500, fontSize: 11, cursor: 'pointer', userSelect: 'none', whiteSpace: 'nowrap' }}>
                  {label} {sort.col === col ? (sort.dir === 'asc' ? '↑' : '↓') : ''}
                </th>
              ))}
              <th style={{ padding: '10px 14px', color: '#9d9a90', fontWeight: 500, fontSize: 11 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={9} style={{ padding: '48px', textAlign: 'center', color: '#9d9a90', fontSize: 13 }}>No leads match your filters</td></tr>
            ) : filtered.map(lead => (
              <tr key={lead.id} className="lead-row" style={{ background: selected.has(lead.id) ? '#fdf8ec' : undefined }}>
                <td style={{ padding: '10px 16px' }}>
                  <input type="checkbox" checked={selected.has(lead.id)} onChange={() => toggleSelect(lead.id)}
                    style={{ cursor: 'pointer', accentColor: 'var(--navy)' }} />
                </td>
                <td style={{ padding: '10px 14px' }}>
                  <div style={{ fontWeight: 500, color: '#1a1814' }}>{lead.name}</div>
                  <div style={{ fontSize: 11, color: '#9d9a90', marginTop: 1 }}>{lead.email}</div>
                </td>
                <td style={{ padding: '10px 14px', color: '#5f5c52' }}>{lead.role}</td>
                <td style={{ padding: '10px 14px', color: '#5f5c52' }}>{lead.city}</td>
                <td style={{ padding: '10px 14px', color: '#5f5c52' }}>{lead.practice}</td>
                <td style={{ padding: '10px 14px' }}><ScoreBadge score={lead.score} /></td>
                <td style={{ padding: '10px 14px', color: '#5f5c52' }}>{lead.source}</td>
                <td style={{ padding: '10px 14px' }}><StatusPill status={lead.status} /></td>
                <td style={{ padding: '10px 14px' }}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid #eceae4', background: 'none', fontSize: 11.5, color: '#5f5c52', cursor: 'pointer' }}>Email</button>
                    <button style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid #eceae4', background: 'none', fontSize: 11.5, color: '#5f5c52', cursor: 'pointer' }}>DM</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ padding: '12px 16px', borderTop: '1px solid #eceae4', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#faf9f6' }}>
          <span style={{ fontSize: 12, color: '#9d9a90' }}>Showing {filtered.length} of {mockLeads.length} leads</span>
          <div style={{ display: 'flex', gap: 4 }}>
            {['1', '2', '3', '...', '12'].map((p, i) => (
              <button key={i} style={{ width: 28, height: 28, borderRadius: 6, border: '1px solid #eceae4', background: p === '1' ? 'var(--navy)' : '#fff', color: p === '1' ? '#fff' : '#5f5c52', fontSize: 12, cursor: 'pointer' }}>{p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
