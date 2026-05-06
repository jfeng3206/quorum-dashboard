// Brand primitives for Quorum.
const { useState } = React;

window.Btn = function Btn({ kind = 'primary', size = 'md', children, ...rest }) {
  const styles = {
    primary: { bg: '#C8651B', fg: '#fff' },
    ink: { bg: '#14130F', fg: '#fff' },
    ghost: { bg: 'transparent', fg: '#3D3A33' },
    outline: { bg: '#FFF', fg: '#14130F', border: 'inset 0 0 0 1px #D7D2C7' },
    danger: { bg: '#A23A2C', fg: '#fff' },
  }[kind];
  const pad = size === 'sm' ? '6px 12px' : size === 'lg' ? '11px 20px' : '9px 16px';
  const fs = size === 'sm' ? 12 : size === 'lg' ? 16 : 14;
  return (
    <button
      style={{
        background: styles.bg,
        color: styles.fg,
        border: 0,
        padding: pad,
        borderRadius: 8,
        boxShadow: styles.border || 'none',
        font: `600 ${fs}px 'Inter Tight', sans-serif`,
        cursor: 'pointer',
        transition: 'transform 80ms var(--ease), filter 120ms var(--ease)',
      }}
      onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
      onMouseUp={(e) => e.currentTarget.style.transform = ''}
      onMouseLeave={(e) => e.currentTarget.style.transform = ''}
      {...rest}
    >{children}</button>
  );
};

window.Chip = function Chip({ tone = 'amber', dot = true, children }) {
  const tones = {
    amber: { bg: '#F4E3CE', fg: '#5C2C0A', dot: '#C8651B' },
    indigo: { bg: '#DDE0F2', fg: '#161E4A', dot: '#2E3A8C' },
    moss: { bg: '#DEE6CE', fg: '#243216', dot: '#4F6B3A' },
    rust: { bg: '#F0D9D4', fg: '#4E140C', dot: '#A23A2C' },
    slate: { bg: '#DFE2E6', fg: '#1F252C', dot: '#5A6470' },
  }[tone];
  return (
    <span style={{
      background: tones.bg, color: tones.fg,
      padding: dot ? '4px 10px 4px 8px' : '4px 10px',
      borderRadius: 999,
      fontSize: 12, fontWeight: 500,
      display: 'inline-flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap',
    }}>
      {dot && <span style={{ width: 6, height: 6, background: tones.dot, borderRadius: 999 }}></span>}
      {children}
    </span>
  );
};

window.Avatar = function Avatar({ user, size = 32 }) {
  const p = window.paletteFor(user.userId);
  return (
    <div style={{
      width: size, height: size, borderRadius: 999,
      background: p.bg, color: p.fg,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      font: `600 ${Math.round(size * 0.36)}px 'Inter Tight', sans-serif`,
      flexShrink: 0,
    }}>{window.initials(user.displayName)}</div>
  );
};

window.Card = function Card({ children, style }) {
  return (
    <div style={{
      background: '#FFFFFF',
      borderRadius: 14,
      boxShadow: '0 1px 0 rgba(20,19,15,0.04), 0 1px 2px rgba(20,19,15,0.04), inset 0 0 0 1px rgba(20,19,15,0.06)',
      ...style,
    }}>{children}</div>
  );
};

window.Eyebrow = function Eyebrow({ children, style }) {
  return <div style={{
    fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase',
    color: '#6B6760', fontWeight: 500, ...style,
  }}>{children}</div>;
};

// Lucide-style 1.5px outline icons, hand-rolled to avoid a CDN dep at render time.
window.Icon = function Icon({ name, size = 18, color = 'currentColor' }) {
  const paths = {
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    trending: <><path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></>,
    refresh: <><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></>,
    chevron: <path d="M9 18l6-6-6-6"/>,
    home: <><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></>,
    arrow: <><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0 }}>{paths[name]}</svg>
  );
};
