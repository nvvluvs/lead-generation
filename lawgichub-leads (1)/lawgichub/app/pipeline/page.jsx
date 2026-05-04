'use client';
import { mockLeads, pipelineStages } from '../../lib/data';

function LeadCard({ lead }) {
  const scoreColor = lead.score >= 80 ? '#16a34a' : lead.score >= 60 ? '#c9a84c' : '#dc2626';
  const scoreBg = lead.score >= 80 ? '#f0fdf4' : lead.score >= 60 ? '#fdf8ec' : '#fef3f2';
  return (
    <div className="card-hover" style={{ background: '#fff', borderRadius: 10, padding: '14px 14px', border: '1px solid #eceae4', cursor: 'grab', marginBottom: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#1a1814' }}>{lead.name}</div>
          <div style={{ fontSize: 11.5, color: '#9d9a90', marginTop: 1 }}>{lead.role}</div>
        </div>
        <span style={{ background: scoreBg, color: scoreColor, fontSize: 11, fontWeight: 700, padding: '2px 7px', borderRadius: 4 }}>{lead.score}</span>
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 10.5, background: '#f0ede8', color: '#5f5c52', padding: '2px 7px', borderRadius: 12 }}>{lead.city}</span>
        <span style={{ fontSize: 10.5, background: '#f0ede8', color: '#5f5c52', padding: '2px 7px', borderRadius: 12 }}>{lead.practice}</span>
        <span style={{ fontSize: 10.5, background: '#f0ede8', color: '#5f5c52', padding: '2px 7px', borderRadius: 12 }}>{lead.source}</span>
      </div>
      <div style={{ marginTop: 10, display: 'flex', gap: 6 }}>
        <button style={{ flex: 1, padding: '5px 0', borderRadius: 6, border: '1px solid #eceae4', background: 'none', fontSize: 11, color: '#5f5c52', cursor: 'pointer' }}>Email</button>
        <button style={{ flex: 1, padding: '5px 0', borderRadius: 6, border: '1px solid #eceae4', background: 'none', fontSize: 11, color: '#5f5c52', cursor: 'pointer' }}>LinkedIn</button>
        <button style={{ flex: 1, padding: '5px 0', borderRadius: 6, border: '1px solid #eceae4', background: 'none', fontSize: 11, color: '#5f5c52', cursor: 'pointer' }}>WA</button>
      </div>
    </div>
  );
}

export default function PipelinePage() {
  const leadsByStage = {};
  pipelineStages.forEach(s => { leadsByStage[s.id] = []; });
  mockLeads.forEach(l => { if (leadsByStage[l.status]) leadsByStage[l.status].push(l); });

  // Fill empty stages with count from pipelineStages (mock)
  const extendedMap = {
    new: mockLeads.filter(l => l.status === 'new'),
    contacted: mockLeads.filter(l => l.status === 'contacted'),
    replied: mockLeads.filter(l => l.status === 'replied'),
    meeting: mockLeads.filter(l => l.status === 'meeting'),
    converted: mockLeads.filter(l => l.status === 'converted'),
  };

  return (
    <div style={{ padding: '32px 36px', minHeight: '100vh' }}>
      <div className="fade-up fade-up-1" style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 26, fontWeight: 600, color: '#1a1814', margin: 0 }}>Pipeline</h1>
          <p style={{ fontSize: 13.5, color: '#7a776e', margin: '4px 0 0' }}>Drag leads across stages · 429 total in pipeline</p>
        </div>
        <div style={{ display: 'flex', gap: 16, fontSize: 12.5 }}>
          {[
            { label: 'Weekly goal', val: '50 meetings', color: '#1a1814' },
            { label: 'Achieved', val: '31 (62%)', color: '#c9a84c' },
          ].map(m => (
            <div key={m.label} style={{ textAlign: 'right' }}>
              <div style={{ color: '#9d9a90' }}>{m.label}</div>
              <div style={{ fontWeight: 600, color: m.color }}>{m.val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Kanban columns */}
      <div className="fade-up fade-up-2" style={{ display: 'flex', gap: 14, overflowX: 'auto', paddingBottom: 16, alignItems: 'flex-start' }}>
        {pipelineStages.map((stage, si) => {
          const leads = extendedMap[stage.id] || [];
          const total = stage.count;
          return (
            <div key={stage.id} style={{ minWidth: 220, maxWidth: 230, flex: '0 0 220px' }}>
              {/* Column header */}
              <div style={{ background: stage.bg, borderRadius: 10, padding: '12px 14px', marginBottom: 10, border: `1px solid ${stage.color}22` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: stage.color }}>{stage.label}</div>
                  <div style={{ width: 22, height: 22, borderRadius: 6, background: stage.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#fff' }}>{total}</div>
                </div>
                {stage.id === 'converted' && (
                  <div style={{ fontSize: 11.5, color: '#16a34a', marginTop: 4, fontWeight: 500 }}>₹18,000 MRR</div>
                )}
              </div>

              {/* Cards */}
              <div style={{ minHeight: 80 }}>
                {leads.map(lead => <LeadCard key={lead.id} lead={lead} />)}
                {leads.length === 0 && (
                  <div style={{ border: '1.5px dashed #eceae4', borderRadius: 10, padding: '24px 12px', textAlign: 'center', color: '#c8c5bc', fontSize: 12 }}>
                    Drop leads here
                  </div>
                )}
                {/* Show count indicator for stages with more leads than displayed */}
                {total > leads.length && (
                  <div style={{ textAlign: 'center', fontSize: 11.5, color: '#9d9a90', padding: '8px', background: '#faf9f6', borderRadius: 8, border: '1px solid #eceae4' }}>
                    +{total - leads.length} more leads
                  </div>
                )}
              </div>

              {/* Add lead button */}
              <button style={{ width: '100%', marginTop: 8, padding: '8px', borderRadius: 8, border: '1px dashed #d5d2c8', background: 'none', fontSize: 12, color: '#9d9a90', cursor: 'pointer' }}>
                + Add lead
              </button>
            </div>
          );
        })}
      </div>

      {/* Summary row */}
      <div className="fade-up fade-up-3" style={{ marginTop: 24, background: '#fff', borderRadius: 12, padding: '18px 24px', border: '1px solid #eceae4', display: 'flex', gap: 32 }}>
        <div>
          <div style={{ fontSize: 11, color: '#9d9a90', marginBottom: 4 }}>Automation running</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {['Email sequence', 'LinkedIn DMs', 'Score update'].map(a => (
              <span key={a} style={{ fontSize: 11.5, background: '#f0fdf4', color: '#16a34a', padding: '3px 9px', borderRadius: 12, fontWeight: 500 }}>{a}</span>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 11, color: '#9d9a90', marginBottom: 4 }}>Paused</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {['WhatsApp blast'].map(a => (
              <span key={a} style={{ fontSize: 11.5, background: '#f5f3ff', color: '#7c3aed', padding: '3px 9px', borderRadius: 12, fontWeight: 500 }}>{a}</span>
            ))}
          </div>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
          <button style={{ padding: '8px 18px', borderRadius: 8, background: 'var(--navy)', color: '#fff', border: 'none', fontSize: 12.5, fontWeight: 500, cursor: 'pointer' }}>
            Run scrape now
          </button>
        </div>
      </div>
    </div>
  );
}
