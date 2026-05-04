'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const nav = [
  { href: '/', label: 'Dashboard', icon: (
    <svg className="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="1" y="1" width="6" height="6" rx="1.5"/><rect x="9" y="1" width="6" height="6" rx="1.5"/>
      <rect x="1" y="9" width="6" height="6" rx="1.5"/><rect x="9" y="9" width="6" height="6" rx="1.5"/>
    </svg>
  )},
  { href: '/leads', label: 'All Leads', icon: (
    <svg className="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="6" cy="5" r="3"/><path d="M1 14c0-3 2-5 5-5s5 2 5 5"/>
      <path d="M12 3.5c1.1.4 2 1.6 2 3s-.9 2.6-2 3"/>
    </svg>
  )},
  { href: '/pipeline', label: 'Pipeline', icon: (
    <svg className="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M2 4h3v8H2z"/><path d="M6.5 6h3v6h-3z"/><path d="M11 2h3v10h-3z"/>
    </svg>
  )},
  { href: '/sequences', label: 'Sequences', icon: (
    <svg className="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="12" height="3" rx="1.5"/>
      <rect x="2" y="7" width="9" height="3" rx="1.5"/>
      <rect x="2" y="12" width="6" height="2" rx="1"/>
    </svg>
  )},
  { href: '/sources', label: 'Sources', icon: (
    <svg className="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="8" cy="8" r="6"/><path d="M8 2c0 0-4 3-4 6s4 6 4 6"/>
      <path d="M2 8h12"/><path d="M8 2c0 0 4 3 4 6s-4 6-4 6"/>
    </svg>
  )},
];

const statusItems = [
  { label: 'Bar Council scrape', status: 'running', color: '#16a34a' },
  { label: 'Email warmup', status: 'active', color: '#c9a84c' },
  { label: 'LinkedIn DMs', status: 'paused', color: '#6b7280' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside style={{ width: 220, minHeight: '100vh', background: 'var(--navy)', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
      {/* Logo */}
      <div style={{ padding: '24px 20px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1L2 5v6l6 4 6-4V5L8 1z" fill="var(--navy)" stroke="var(--navy)" strokeWidth="0.5"/>
            </svg>
          </div>
          <div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 16, fontWeight: 600, color: '#fff', letterSpacing: '-0.01em' }}>
              LawgicHub
            </div>
            <div style={{ fontSize: 10, color: '#6b7a93', marginTop: -2 }}>Lead Engine</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: '4px 12px', flex: 1 }}>
        <div style={{ fontSize: 10, fontWeight: 600, color: '#3d4f6a', letterSpacing: '0.08em', textTransform: 'uppercase', padding: '8px 6px 6px' }}>
          Navigation
        </div>
        {nav.map(item => (
          <Link
            key={item.href}
            href={item.href}
            className={`nav-link${pathname === item.href ? ' active' : ''}`}
          >
            {item.icon}
            {item.label}
          </Link>
        ))}

        {/* Automation status */}
        <div style={{ fontSize: 10, fontWeight: 600, color: '#3d4f6a', letterSpacing: '0.08em', textTransform: 'uppercase', padding: '20px 6px 6px' }}>
          Automation
        </div>
        {statusItems.map(s => (
          <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', fontSize: 12, color: '#6b7a93' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: s.color, display: 'block', flexShrink: 0 }}/>
            <span style={{ flex: 1 }}>{s.label}</span>
            <span style={{ fontSize: 10, color: s.color }}>{s.status}</span>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--navy-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600, color: 'var(--gold)' }}>
            LH
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 500, color: '#c8d3e0' }}>Growth Team</div>
            <div style={{ fontSize: 10, color: '#3d4f6a' }}>lawgichub.com</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
