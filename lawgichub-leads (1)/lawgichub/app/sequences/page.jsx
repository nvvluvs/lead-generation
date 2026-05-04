'use client';
import { useState } from 'react';
import { emailSequences } from '../../lib/data';

const channelIcon = {
  email: (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="1" y="3" width="14" height="10" rx="2"/><path d="m1 5 7 5 7-5"/>
    </svg>
  ),
  linkedin: (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="1" y="1" width="14" height="14" rx="2"/>
      <path d="M4 7v5M4 4.5v.5M7 12V9c0-1.5 2-1.5 2 0v3M9 9v3"/>
    </svg>
  ),
  whatsapp: (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="8" cy="8" r="6.5"/>
      <path d="M5.5 7c.3-.5.8-1 1.5-1s1.2.5 1.5 1c.2.5 0 1-.5 1.5-.5.5-.5 1 .5 2"/>
    </svg>
  ),
};

const channelColors = {
  email: { bg: '#eff6ff', color: '#2563eb' },
  linkedin: { bg: '#f0f7ff', color: '#0a66c2' },
  whatsapp: { bg: '#f0fdf4', color: '#16a34a' },
};

const tokens = ['{{first_name}}', '{{role}}', '{{city}}', '{{practice_area}}', '{{college}}', '{{firm_name}}', '{{bar_council_state}}', '{{month}}', '{{years_experience}}'];

function StepCard({ step, idx, total }) {
  const ch = channelColors[step.channel] || channelColors.email;
  return (
    <div style={{ display: 'flex', gap: 14, marginBottom: 0 }}>
      {/* Timeline */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, width: 32 }}>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: ch.bg, border: `2px solid ${ch.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: ch.color, zIndex: 1 }}>
          {channelIcon[step.channel]}
        </div>
        {idx < total - 1 && <div style={{ width: 2, flex: 1, background: '#eceae4', margin: '4px 0', minHeight: 24 }} />}
      </div>

      {/* Card */}
      <div className="card-hover" style={{ flex: 1, background: '#fff', borderRadius: 12, border: '1px solid #eceae4', padding: '16px 18px', marginBottom: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: 11.5, fontWeight: 600, color: ch.color, background: ch.bg, padding: '3px 9px', borderRadius: 12 }}>
              Day {step.day}
            </span>
            <span style={{ fontSize: 11.5, color: '#9d9a90', textTransform: 'capitalize' }}>{step.channel}</span>
          </div>
        </div>
        {step.subject && (
          <div style={{ fontSize: 12, fontWeight: 600, color: '#1a1814', marginBottom: 6, background: '#faf9f6', padding: '6px 10px', borderRadius: 6 }}>
            Subject: {step.subject}
          </div>
        )}
        <div style={{ fontSize: 12.5, color: '#5f5c52', lineHeight: 1.65, whiteSpace: 'pre-line', background: '#faf9f6', padding: '10px 12px', borderRadius: 8, fontFamily: 'DM Sans, sans-serif' }}>
          {step.body}
        </div>
        {step.cta && (
          <div style={{ marginTop: 10, display: 'inline-block', fontSize: 12, fontWeight: 600, color: 'var(--gold)', background: 'var(--gold-faint)', padding: '5px 12px', borderRadius: 6 }}>
            {step.cta}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SequencesPage() {
  const [activeSeq, setActiveSeq] = useState(0);
  const seq = emailSequences[activeSeq];

  return (
    <div style={{ padding: '32px 36px', maxWidth: 1100 }}>
      <div className="fade-up fade-up-1" style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 26, fontWeight: 600, color: '#1a1814', margin: 0 }}>Outbound Sequences</h1>
          <p style={{ fontSize: 13.5, color: '#7a776e', margin: '4px 0 0' }}>Multi-channel automated outreach flows</p>
        </div>
        <button style={{ padding: '9px 18px', borderRadius: 9, background: 'var(--gold)', color: '#fff', border: 'none', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
          + New sequence
        </button>
      </div>

      <div className="fade-up fade-up-2" style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 20 }}>
        {/* Sequence list */}
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#9d9a90', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 10 }}>Sequences</div>
          {emailSequences.map((s, i) => (
            <div key={s.id} onClick={() => setActiveSeq(i)} className="card-hover"
              style={{ background: activeSeq === i ? 'var(--navy)' : '#fff', borderRadius: 10, padding: '14px 16px', border: `1px solid ${activeSeq === i ? 'transparent' : '#eceae4'}`, marginBottom: 8, cursor: 'pointer' }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: activeSeq === i ? '#fff' : '#1a1814', marginBottom: 4 }}>{s.name}</div>
              <div style={{ fontSize: 11.5, color: activeSeq === i ? '#6b7a93' : '#9d9a90', marginBottom: 8 }}>{s.target}</div>
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: activeSeq === i ? 'var(--gold)' : '#1a1814' }}>{s.openRate}%</div>
                  <div style={{ fontSize: 10, color: activeSeq === i ? '#6b7a93' : '#9d9a90' }}>Opens</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: activeSeq === i ? 'var(--gold)' : '#16a34a' }}>{s.replyRate}%</div>
                  <div style={{ fontSize: 10, color: activeSeq === i ? '#6b7a93' : '#9d9a90' }}>Replies</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: activeSeq === i ? 'var(--gold)' : '#1a1814' }}>{s.steps.length}</div>
                  <div style={{ fontSize: 10, color: activeSeq === i ? '#6b7a93' : '#9d9a90' }}>Steps</div>
                </div>
              </div>
            </div>
          ))}

          {/* Personalization tokens */}
          <div style={{ marginTop: 20 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: '#9d9a90', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 10 }}>Personalization tokens</div>
            <div style={{ background: '#fff', borderRadius: 10, padding: '14px', border: '1px solid #eceae4', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {tokens.map(t => (
                <span key={t} style={{ fontSize: 10.5, background: '#fdf8ec', color: '#c9a84c', padding: '3px 8px', borderRadius: 4, fontFamily: 'monospace', fontWeight: 600 }}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Active sequence detail */}
        <div>
          <div style={{ background: '#fff', borderRadius: 12, padding: '18px 20px', border: '1px solid #eceae4', marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: '#1a1814' }}>{seq.name}</div>
              <div style={{ fontSize: 12.5, color: '#9d9a90', marginTop: 2 }}>Target: {seq.target} · {seq.steps.length} touchpoints</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button style={{ padding: '7px 14px', borderRadius: 7, border: '1px solid #eceae4', background: '#fff', fontSize: 12.5, color: '#5f5c52', cursor: 'pointer' }}>Edit</button>
              <button style={{ padding: '7px 14px', borderRadius: 7, border: 'none', background: 'var(--navy)', fontSize: 12.5, color: '#fff', cursor: 'pointer', fontWeight: 500 }}>Activate</button>
            </div>
          </div>

          <div style={{ padding: '4px 0' }}>
            {seq.steps.map((step, i) => (
              <StepCard key={i} step={step} idx={i} total={seq.steps.length} />
            ))}
          </div>

          {/* Add step */}
          <button style={{ width: '100%', marginTop: 4, padding: '12px', borderRadius: 10, border: '1.5px dashed #d5d2c8', background: 'none', fontSize: 13, color: '#9d9a90', cursor: 'pointer' }}>
            + Add step
          </button>

          {/* Channels guide */}
          <div style={{ marginTop: 20, background: '#fff', borderRadius: 12, padding: '18px 20px', border: '1px solid #eceae4' }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#1a1814', marginBottom: 12 }}>Channel limits (Indian compliance)</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
              {[
                { ch: 'Email', limit: '50/inbox/day', tip: 'Rotate 5+ inboxes', color: '#2563eb' },
                { ch: 'LinkedIn', limit: '25 req/day', tip: 'Expandi safe limits', color: '#0a66c2' },
                { ch: 'WhatsApp', limit: '1,000/day', tip: 'Meta BSP required', color: '#16a34a' },
              ].map(c => (
                <div key={c.ch} style={{ background: '#faf9f6', borderRadius: 8, padding: '12px 14px' }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: c.color, marginBottom: 4 }}>{c.ch}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#1a1814' }}>{c.limit}</div>
                  <div style={{ fontSize: 11, color: '#9d9a90', marginTop: 2 }}>{c.tip}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
