'use client';
import { useState } from 'react';
import { sourceStats } from '../../lib/data';

const tierColors = {
  'Tier 1': { bg: '#f0fdf4', color: '#16a34a', border: '#bbf7d0' },
  'Tier 2': { bg: '#fdf8ec', color: '#c9a84c', border: '#fde68a' },
  'Tier 3': { bg: '#f5f3ff', color: '#7c3aed', border: '#ddd6fe' },
};

const toolMap = {
  'Bar Council Directories': { scraper: 'Python Playwright', schedule: 'Daily 6 AM', proxy: 'Bright Data' },
  'LinkedIn Sales Navigator': { scraper: 'PhantomBuster', schedule: 'Daily 7 AM', proxy: 'LinkedIn native' },
  'IndianKanoon': { scraper: 'Python BS4', schedule: 'Daily 6:30 AM', proxy: 'Bright Data' },
  'LegallyIndia / BarBench': { scraper: 'Apify Actor', schedule: 'Daily 8 AM', proxy: 'Apify proxy' },
  'Google Maps (Justdial)': { scraper: 'Apify Maps Actor', schedule: 'Daily 9 AM', proxy: 'Apify proxy' },
  'Instagram Hashtags': { scraper: 'Apify Instagram', schedule: 'Daily 10 AM', proxy: 'Bright Data' },
  'X / Twitter Bio Search': { scraper: 'Apify Twitter', schedule: 'Daily 9:30 AM', proxy: 'Apify proxy' },
  'Internshala / LawSikho': { scraper: 'Python Playwright', schedule: 'Weekly Mon', proxy: 'Bright Data' },
  'WhatsApp Legal Groups': { scraper: 'Manual export', schedule: 'Manual', proxy: 'N/A' },
  'Telegram Legal Groups': { scraper: 'Telegram API', schedule: 'Weekly', proxy: 'N/A' },
  'Facebook Law Groups': { scraper: 'Manual', schedule: 'Manual', proxy: 'N/A' },
};

export default function SourcesPage() {
  const [sources, setSources] = useState(sourceStats);
  const [expanded, setExpanded] = useState(null);

  const toggle = (i) => {
    const next = [...sources];
    next[i] = { ...next[i], enabled: !next[i].enabled };
    setSources(next);
  };

  const totalLeads = sources.filter(s => s.enabled).reduce((a, s) => a + s.leads, 0);
  const avgQuality = Math.round(sources.filter(s => s.enabled).reduce((a, s) => a + s.quality, 0) / sources.filter(s => s.enabled).length || 0);

  return (
    <div style={{ padding: '32px 36px', maxWidth: 1000 }}>
      <div className="fade-up fade-up-1" style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 26, fontWeight: 600, color: '#1a1814', margin: 0 }}>Lead Sources</h1>
        <p style={{ fontSize: 13.5, color: '#7a776e', margin: '4px 0 0' }}>Configure and monitor all scraping sources</p>
      </div>

      {/* Summary */}
      <div className="fade-up fade-up-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Active sources', value: sources.filter(s => s.enabled).length, suffix: `/ ${sources.length}`, color: '#16a34a' },
          { label: 'Est. leads/day', value: totalLeads, suffix: '', color: '#1a1814' },
          { label: 'Avg quality score', value: avgQuality, suffix: '/100', color: '#c9a84c' },
          { label: 'Daily cost', value: '~₹800', suffix: '/day', color: '#2563eb' },
        ].map(m => (
          <div key={m.label} className="card-hover" style={{ background: '#fff', borderRadius: 12, padding: '16px 18px', border: '1px solid #eceae4' }}>
            <div style={{ fontSize: 11.5, color: '#9d9a90', marginBottom: 6 }}>{m.label}</div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, fontWeight: 600, color: m.color }}>
              {m.value}<span style={{ fontSize: 14, color: '#9d9a90' }}>{m.suffix}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Sources list */}
      {['Tier 1', 'Tier 2', 'Tier 3'].map(tier => {
        const tc = tierColors[tier];
        const tierSources = sources.filter(s => s.tag === tier);
        return (
          <div key={tier} className="fade-up fade-up-3" style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: tc.color, background: tc.bg, border: `1px solid ${tc.border}`, padding: '3px 10px', borderRadius: 12 }}>{tier}</span>
              <span style={{ fontSize: 12, color: '#9d9a90' }}>
                {tier === 'Tier 1' ? 'Highest intent · verified professionals' : tier === 'Tier 2' ? 'High volume · mixed quality' : 'Supplemental · manual effort needed'}
              </span>
            </div>

            <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #eceae4', overflow: 'hidden' }}>
              {tierSources.map((source, si) => {
                const globalIdx = sources.indexOf(source);
                const tool = toolMap[source.name] || {};
                const isExp = expanded === source.name;
                return (
                  <div key={source.name} style={{ borderBottom: si < tierSources.length - 1 ? '1px solid #eceae4' : 'none' }}>
                    <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14, background: isExp ? '#faf9f6' : undefined }}>
                      <div style={{ fontSize: 20 }}>{source.icon}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 500, color: '#1a1814', fontSize: 13.5 }}>{source.name}</div>
                        <div style={{ fontSize: 11.5, color: '#9d9a90', marginTop: 2 }}>
                          {source.leads} leads/day · Quality: {source.quality}/100 · {source.cost}
                        </div>
                      </div>

                      {/* Quality bar */}
                      <div style={{ width: 80 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                          <span style={{ fontSize: 10, color: '#9d9a90' }}>Quality</span>
                          <span style={{ fontSize: 10, fontWeight: 600, color: source.quality >= 70 ? '#16a34a' : '#c9a84c' }}>{source.quality}%</span>
                        </div>
                        <div style={{ height: 4, background: '#f0ede8', borderRadius: 2, overflow: 'hidden' }}>
                          <div style={{ width: `${source.quality}%`, height: '100%', background: source.quality >= 70 ? '#16a34a' : '#c9a84c', borderRadius: 2 }} />
                        </div>
                      </div>

                      <button onClick={() => setExpanded(isExp ? null : source.name)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9d9a90', fontSize: 11.5, padding: '4px 8px' }}>
                        {isExp ? 'Less ▲' : 'Details ▼'}
                      </button>

                      <label className="toggle-switch">
                        <input type="checkbox" checked={source.enabled} onChange={() => toggle(globalIdx)} />
                        <span className="toggle-slider" />
                      </label>
                    </div>

                    {isExp && (
                      <div style={{ padding: '0 20px 16px 20px', background: '#faf9f6', borderTop: '1px solid #eceae4' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 12 }}>
                          {[
                            { label: 'Scraper', val: tool.scraper },
                            { label: 'Schedule', val: tool.schedule },
                            { label: 'Proxy', val: tool.proxy },
                          ].map(d => (
                            <div key={d.label} style={{ background: '#fff', borderRadius: 8, padding: '10px 12px', border: '1px solid #eceae4' }}>
                              <div style={{ fontSize: 10.5, color: '#9d9a90', marginBottom: 3 }}>{d.label}</div>
                              <div style={{ fontSize: 13, fontWeight: 500, color: '#1a1814' }}>{d.val || '—'}</div>
                            </div>
                          ))}
                        </div>
                        <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
                          <button style={{ padding: '7px 14px', borderRadius: 7, border: '1px solid #eceae4', background: '#fff', fontSize: 12, color: '#5f5c52', cursor: 'pointer' }}>
                            View logs
                          </button>
                          <button style={{ padding: '7px 14px', borderRadius: 7, border: 'none', background: 'var(--navy)', fontSize: 12, color: '#fff', cursor: 'pointer', fontWeight: 500 }}>
                            Run now
                          </button>
                          <button style={{ padding: '7px 14px', borderRadius: 7, border: '1px solid #eceae4', background: '#fff', fontSize: 12, color: '#5f5c52', cursor: 'pointer' }}>
                            Edit schedule
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Enrichment stack */}
      <div className="fade-up fade-up-4" style={{ background: '#fff', borderRadius: 12, padding: '20px 24px', border: '1px solid #eceae4' }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#1a1814', marginBottom: 14 }}>Enrichment pipeline</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {[
            { name: 'Hunter.io', action: 'Find email', status: 'active' },
            { name: 'ZeroBounce', action: 'Validate email', status: 'active' },
            { name: 'Clearbit', action: 'Enrich profile', status: 'active' },
            { name: 'Truecaller API', action: 'Verify phone', status: 'paused' },
          ].map((t, i) => (
            <div key={t.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ background: t.status === 'active' ? '#f0fdf4' : '#f5f5f5', borderRadius: 8, padding: '10px 14px', border: `1px solid ${t.status === 'active' ? '#bbf7d0' : '#eceae4'}` }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: '#1a1814' }}>{t.name}</div>
                <div style={{ fontSize: 11, color: '#9d9a90' }}>{t.action}</div>
                <div style={{ fontSize: 10, marginTop: 3, color: t.status === 'active' ? '#16a34a' : '#9d9a90', fontWeight: 600 }}>{t.status}</div>
              </div>
              {i < 3 && <span style={{ color: '#c8c5bc', fontSize: 18 }}>→</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
