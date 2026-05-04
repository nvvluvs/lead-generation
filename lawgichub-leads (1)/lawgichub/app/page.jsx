import { activityFeed, mockLeads, pipelineStages } from '../lib/data';

const metrics = [
  { label: 'Total leads', value: '12,483', change: '+234 today', up: true },
  { label: 'Avg lead score', value: '68.4', change: '+2.1 this week', up: true },
  { label: 'Emails sent', value: '1,840', change: 'This week', up: null },
  { label: 'Conversion rate', value: '4.2%', change: '+0.3% vs last week', up: true },
  { label: 'Meetings booked', value: '31', change: 'This month', up: null },
  { label: 'Revenue pipeline', value: '₹31K', change: 'Active deals', up: null },
];

const channelStats = [
  { channel: 'Cold Email', sent: 1840, opened: 774, replied: 125, meetings: 18, color: '#2563eb' },
  { channel: 'LinkedIn DM', sent: 623, opened: 487, replied: 89, meetings: 11, color: '#7c3aed' },
  { channel: 'WhatsApp', sent: 412, opened: 380, replied: 67, meetings: 2, color: '#16a34a' },
];

const topSources = [
  { name: 'Bar Council', leads: 182, pct: 72 },
  { name: 'LinkedIn', leads: 134, pct: 53 },
  { name: 'Google Maps', leads: 241, pct: 95 },
  { name: 'IndianKanoon', leads: 97, pct: 38 },
  { name: 'LegallyIndia', leads: 63, pct: 25 },
];

function typeColor(type) {
  const map = { lead: '#2563eb', open: '#7c3aed', reply: '#c9a84c', score: '#6b7a93', whatsapp: '#16a34a', meeting: '#f59e0b', convert: '#16a34a', scrape: '#0891b2' };
  return map[type] || '#6b7a93';
}

export default function Dashboard() {
  const recentLeads = mockLeads.slice(0, 5);

  return (
    <div style={{ padding: '32px 36px', maxWidth: 1100 }}>
      {/* Header */}
      <div className="fade-up fade-up-1" style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 26, fontWeight: 600, color: '#1a1814', margin: 0, letterSpacing: '-0.02em' }}>
          Lead Engine Dashboard
        </h1>
        <p style={{ fontSize: 13.5, color: '#7a776e', margin: '4px 0 0' }}>
          Monday, live data · Last sync 2 min ago
        </p>
      </div>

      {/* Metrics grid */}
      <div className="fade-up fade-up-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 28 }}>
        {metrics.map((m, i) => (
          <div key={i} className="card-hover" style={{ background: '#fff', borderRadius: 12, padding: '18px 20px', border: '1px solid #eceae4' }}>
            <div style={{ fontSize: 12, color: '#9d9a90', fontWeight: 500, marginBottom: 6 }}>{m.label}</div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 28, fontWeight: 600, color: '#1a1814', lineHeight: 1 }}>{m.value}</div>
            <div style={{ fontSize: 11.5, marginTop: 6, color: m.up === true ? '#16a34a' : m.up === false ? '#dc2626' : '#9d9a90' }}>
              {m.up === true ? '↑ ' : m.up === false ? '↓ ' : ''}{m.change}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20, marginBottom: 20 }}>
        {/* Pipeline funnel */}
        <div className="fade-up fade-up-3" style={{ background: '#fff', borderRadius: 12, padding: '22px 24px', border: '1px solid #eceae4' }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: '#1a1814', margin: '0 0 18px' }}>Pipeline funnel</h2>
          {pipelineStages.map((stage, i) => {
            const pct = Math.round((stage.count / 429) * 100);
            return (
              <div key={stage.id} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 12.5, color: '#5f5c52', fontWeight: 500 }}>{stage.label}</span>
                  <span style={{ fontSize: 12, color: '#9d9a90' }}>{stage.count} leads · {pct}%</span>
                </div>
                <div style={{ height: 8, background: '#f0ede8', borderRadius: 4, overflow: 'hidden' }}>
                  <div className="bar-fill" style={{ '--bar-w': `${pct}%`, height: '100%', background: stage.color, borderRadius: 4 }} />
                </div>
              </div>
            );
          })}
          <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid #eceae4', display: 'flex', gap: 20 }}>
            <div><div style={{ fontSize: 11, color: '#9d9a90' }}>Total in pipeline</div><div style={{ fontSize: 18, fontWeight: 600, color: '#1a1814', fontFamily: 'Playfair Display, serif' }}>429</div></div>
            <div><div style={{ fontSize: 11, color: '#9d9a90' }}>This week added</div><div style={{ fontSize: 18, fontWeight: 600, color: '#1a1814', fontFamily: 'Playfair Display, serif' }}>+234</div></div>
            <div><div style={{ fontSize: 11, color: '#9d9a90' }}>Conversion rate</div><div style={{ fontSize: 18, fontWeight: 600, color: '#16a34a', fontFamily: 'Playfair Display, serif' }}>4.2%</div></div>
          </div>
        </div>

        {/* Activity feed */}
        <div className="fade-up fade-up-3" style={{ background: '#fff', borderRadius: 12, padding: '22px 24px', border: '1px solid #eceae4' }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: '#1a1814', margin: '0 0 16px' }}>Live activity</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {activityFeed.map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, paddingBottom: 12, marginBottom: 12, borderBottom: i < activityFeed.length - 1 ? '1px solid #f0ede8' : 'none' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: typeColor(a.type), marginTop: 5, flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12.5, color: '#1a1814', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.event}</div>
                  <div style={{ fontSize: 11.5, color: '#9d9a90', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.detail}</div>
                </div>
                <div style={{ fontSize: 10.5, color: '#c8c5bc', flexShrink: 0 }}>{a.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Channel performance */}
        <div className="fade-up fade-up-4" style={{ background: '#fff', borderRadius: 12, padding: '22px 24px', border: '1px solid #eceae4' }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: '#1a1814', margin: '0 0 16px' }}>Channel performance</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
              <thead>
                <tr>
                  {['Channel', 'Sent', 'Opened', 'Replied', 'Meetings'].map(h => (
                    <th key={h} style={{ textAlign: h === 'Channel' ? 'left' : 'right', padding: '0 8px 8px', color: '#9d9a90', fontWeight: 500, borderBottom: '1px solid #eceae4' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {channelStats.map((row, i) => (
                  <tr key={i}>
                    <td style={{ padding: '10px 8px', color: '#1a1814', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ width: 8, height: 8, borderRadius: 2, background: row.color, display: 'block' }} />
                      {row.channel}
                    </td>
                    <td style={{ padding: '10px 8px', textAlign: 'right', color: '#5f5c52' }}>{row.sent.toLocaleString()}</td>
                    <td style={{ padding: '10px 8px', textAlign: 'right', color: '#5f5c52' }}>
                      {row.opened} <span style={{ color: '#c8c5bc', fontSize: 11 }}>({Math.round(row.opened / row.sent * 100)}%)</span>
                    </td>
                    <td style={{ padding: '10px 8px', textAlign: 'right', color: '#5f5c52' }}>
                      {row.replied} <span style={{ color: '#c8c5bc', fontSize: 11 }}>({Math.round(row.replied / row.sent * 100)}%)</span>
                    </td>
                    <td style={{ padding: '10px 8px', textAlign: 'right', color: '#16a34a', fontWeight: 600 }}>{row.meetings}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top sources */}
        <div className="fade-up fade-up-4" style={{ background: '#fff', borderRadius: 12, padding: '22px 24px', border: '1px solid #eceae4' }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: '#1a1814', margin: '0 0 16px' }}>Top sources today</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {topSources.map((s, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 12.5, color: '#1a1814', fontWeight: 500 }}>{s.name}</span>
                  <span style={{ fontSize: 12, color: '#7a776e' }}>{s.leads} leads</span>
                </div>
                <div style={{ height: 6, background: '#f0ede8', borderRadius: 3, overflow: 'hidden' }}>
                  <div className="bar-fill" style={{ '--bar-w': `${s.pct}%`, height: '100%', background: 'var(--gold)', borderRadius: 3 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent leads */}
      <div className="fade-up fade-up-5" style={{ background: '#fff', borderRadius: 12, border: '1px solid #eceae4', overflow: 'hidden' }}>
        <div style={{ padding: '18px 24px', borderBottom: '1px solid #eceae4', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: '#1a1814', margin: 0 }}>Recent leads</h2>
          <a href="/leads" style={{ fontSize: 12.5, color: 'var(--gold)', fontWeight: 500, textDecoration: 'none' }}>View all →</a>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
          <thead>
            <tr style={{ background: '#faf9f6' }}>
              {['Name', 'Role', 'City', 'Practice', 'Score', 'Status'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '10px 16px', color: '#9d9a90', fontWeight: 500, fontSize: 11 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recentLeads.map(lead => (
              <tr key={lead.id} className="lead-row">
                <td style={{ padding: '12px 16px', fontWeight: 500, color: '#1a1814' }}>{lead.name}</td>
                <td style={{ padding: '12px 16px', color: '#5f5c52' }}>{lead.role}</td>
                <td style={{ padding: '12px 16px', color: '#5f5c52' }}>{lead.city}</td>
                <td style={{ padding: '12px 16px', color: '#5f5c52' }}>{lead.practice}</td>
                <td style={{ padding: '12px 16px' }}>
                  <span className="score-badge" style={{
                    background: lead.score >= 80 ? '#f0fdf4' : lead.score >= 60 ? '#fdf8ec' : '#fef3f2',
                    color: lead.score >= 80 ? '#16a34a' : lead.score >= 60 ? '#c9a84c' : '#dc2626',
                  }}>{lead.score}</span>
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <StatusPill status={lead.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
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
