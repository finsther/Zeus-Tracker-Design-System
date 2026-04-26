// Clak TV — Mobile UI kit: Components
// Uses React and assumes react/react-dom/babel are loaded.
// All style objects are uniquely named to avoid collisions.

const Z = {
  bg:      '#0B0D12',
  elev1:   '#14161D',
  elev2:   '#1B1E27',
  fg:      '#F2EFE7',
  fgMuted: '#A7A196',
  fgSubtle:'#6E695E',
  border:  'rgba(255, 248, 220, 0.09)',
  borderStrong: 'rgba(255, 248, 220, 0.16)',
  accent:  '#FFD23F',
  accentContrast: '#0B0D12',
  accentSoft: 'rgba(255,210,63,0.14)',
  cinema:  '#E5484D',
  success: '#30A46C',
  successSoft: 'rgba(48,164,108,0.16)',
  warning: '#F5A524',
  warningSoft: 'rgba(245,165,36,0.16)',
  info:    '#4C8DFF',
  infoSoft: 'rgba(76,141,255,0.16)',
  fontDisplay: '"Fraunces", Georgia, serif',
  fontBody: '"Inter", -apple-system, system-ui, sans-serif',
  fontMono: '"JetBrains Mono", "SF Mono", Menlo, monospace',
};

// ── Lucide icon wrapper ──────────────────────────────────────
function Icon({ name, size = 20, stroke = 1.75, color = 'currentColor', style }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current && window.lucide) window.lucide.createIcons({ nameAttr: 'data-lucide' });
  }, [name]);
  return <i ref={ref} data-lucide={name}
    style={{ width: size, height: size, display: 'inline-flex', color, strokeWidth: stroke, ...style }} />;
}

// ── Clak bolt mark (inline SVG) ──────────────────────────────
function Bolt({ size = 20, color = Z.accent }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" style={{ display: 'inline-block' }}>
      <path d="M37.5 4 L14 36 L28 36 L24.5 60 L50 26 L36 26 L37.5 4 Z"
        fill={color} stroke={color} strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  );
}

// ── Poster — procedurally rendered cinematic gradient ────────
const posterGradients = {
  dune:      ['#4c1d23', '#1a0f12'],
  severance: ['#13324a', '#0a1420'],
  brutalist: ['#4c3a1d', '#1e1810'],
  anora:     ['#2a1d4c', '#100a20'],
  civilwar:  ['#2e2a26', '#0f0d0b'],
  challengers:['#3a1d4c', '#150b20'],
  substance: ['#5a1d2a', '#1a0a10'],
  past:      ['#1d3a4c', '#0a1620'],
  kinds:     ['#4c2d1d', '#180e08'],
};
function Poster({ slug, title, radius = 12, style = {}, children }) {
  const [c1, c2] = posterGradients[slug] || ['#2a2a2a', '#0a0a0a'];
  return (
    <div style={{
      position: 'relative', width: '100%', aspectRatio: '2/3',
      borderRadius: radius, overflow: 'hidden',
      background: `linear-gradient(145deg, ${c1} 0%, ${c2} 100%)`,
      boxShadow: 'inset 0 0 60px rgba(0,0,0,0.4)',
      ...style,
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '0 10px', textAlign: 'center',
        fontFamily: Z.fontDisplay, fontWeight: 600, fontSize: 16,
        letterSpacing: '-0.02em', lineHeight: 1.1,
        color: 'rgba(255,255,255,0.92)',
        textShadow: '0 2px 8px rgba(0,0,0,0.5)',
      }}>{title}</div>
      {children}
    </div>
  );
}

// ── Top nav (blurred, transparent) ───────────────────────────
function TopNav({ title, left, right, transparent = false }) {
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 10,
      display: 'grid', gridTemplateColumns: '48px 1fr 48px',
      alignItems: 'center', padding: '8px 12px', height: 48,
      background: transparent ? 'transparent' : 'rgba(11,13,18,0.75)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: transparent ? 'none' : `1px solid ${Z.border}`,
    }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>{left}</div>
      <div style={{
        textAlign: 'center', fontFamily: Z.fontBody, fontWeight: 600, fontSize: 15, color: Z.fg,
      }}>{title}</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>{right}</div>
    </div>
  );
}

// ── Tab bar (mobile) ─────────────────────────────────────────
function TabBar({ current, onChange }) {
  const items = [
    { k: 'home',      icon: 'home',         label: 'Inicio' },
    { k: 'search',    icon: 'search',       label: 'Buscar' },
    { k: 'watchlist', icon: 'bookmark',     label: 'Mi lista' },
    { k: 'stats',     icon: 'bar-chart-3',  label: 'Stats' },
    { k: 'profile',   icon: 'user-round',   label: 'Perfil' },
  ];
  return (
    <div style={{
      position: 'sticky', bottom: 0, zIndex: 10,
      display: 'flex', justifyContent: 'space-around',
      padding: '8px 4px 24px',
      background: 'rgba(11,13,18,0.85)',
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      borderTop: `1px solid ${Z.border}`,
    }}>
      {items.map(it => {
        const active = current === it.k;
        return (
          <button key={it.k} onClick={() => onChange(it.k)} style={{
            flex: 1, background: 'transparent', border: 0, padding: '4px 0',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, cursor: 'pointer',
            color: active ? Z.accent : Z.fgSubtle,
          }}>
            <Icon name={it.icon} size={22} stroke={active ? 2 : 1.75} />
            <span style={{
              fontFamily: Z.fontBody, fontSize: 10, fontWeight: active ? 600 : 500,
              letterSpacing: 0.2,
            }}>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ── Button ───────────────────────────────────────────────────
function ZButton({ variant = 'primary', icon, children, onClick, style, fullWidth = false, size = 'md' }) {
  const [pressed, setPressed] = React.useState(false);
  const bg = {
    primary: Z.accent, secondary: Z.elev1, ghost: 'transparent', danger: Z.cinema,
  }[variant];
  const color = {
    primary: Z.accentContrast, secondary: Z.fg, ghost: Z.fg, danger: '#fff',
  }[variant];
  const border = variant === 'secondary' ? Z.borderStrong : 'transparent';
  const pad = size === 'sm' ? '8px 14px' : size === 'lg' ? '14px 20px' : '11px 18px';
  const fs = size === 'sm' ? 13 : size === 'lg' ? 15 : 14;
  return (
    <button onClick={onClick}
      onTouchStart={() => setPressed(true)} onTouchEnd={() => setPressed(false)}
      onMouseDown={() => setPressed(true)} onMouseUp={() => setPressed(false)} onMouseLeave={() => setPressed(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        background: bg, color, border: `1px solid ${border}`,
        padding: pad, borderRadius: 10, cursor: 'pointer',
        fontFamily: Z.fontBody, fontSize: fs, fontWeight: 600, letterSpacing: -0.1,
        width: fullWidth ? '100%' : 'auto',
        transform: pressed ? 'scale(0.97)' : 'scale(1)',
        transition: 'transform .1s cubic-bezier(.2,.8,.2,1)',
        ...style,
      }}>
      {icon && <Icon name={icon} size={16} />}
      {children}
    </button>
  );
}

// ── Badge / pill ─────────────────────────────────────────────
function Badge({ tone = 'neutral', icon, children, style }) {
  const tones = {
    neutral:  { bg: Z.elev1, fg: Z.fgMuted, bd: Z.border },
    watched:  { bg: Z.successSoft, fg: Z.success, bd: 'transparent' },
    watching: { bg: Z.warningSoft, fg: Z.warning, bd: 'transparent' },
    saved:    { bg: Z.infoSoft,    fg: Z.info,    bd: 'transparent' },
    featured: { bg: Z.accentSoft,  fg: Z.accent,  bd: 'transparent' },
    danger:   { bg: 'rgba(229,72,77,0.14)', fg: Z.cinema, bd: 'transparent' },
  };
  const t = tones[tone];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '3px 8px', borderRadius: 999,
      background: t.bg, color: t.fg, border: `1px solid ${t.bd}`,
      fontFamily: Z.fontBody, fontSize: 11, fontWeight: 600, letterSpacing: 0.1,
      ...style,
    }}>
      {icon && <Icon name={icon} size={11} stroke={2.2} />}
      {children}
    </span>
  );
}

// ── Meta row (2024 · 2h 16m · Drama) ─────────────────────────
function MetaRow({ items, style }) {
  return (
    <div style={{
      display: 'flex', gap: 6, alignItems: 'center',
      color: Z.fgMuted, fontFamily: Z.fontBody, fontSize: 12, fontWeight: 500,
      ...style,
    }}>
      {items.map((it, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span style={{ opacity: 0.6 }}>·</span>}
          <span>{it}</span>
        </React.Fragment>
      ))}
    </div>
  );
}

// ── Star rating ──────────────────────────────────────────────
function StarRating({ value = 0, onChange, size = 22 }) {
  const [hover, setHover] = React.useState(null);
  const display = hover ?? value;
  return (
    <div style={{ display: 'flex', gap: 4 }} onMouseLeave={() => setHover(null)}>
      {[1, 2, 3, 4, 5].map(n => {
        const active = n <= display;
        return (
          <button key={n}
            onClick={() => onChange && onChange(n)}
            onMouseEnter={() => setHover(n)}
            style={{
              background: 'transparent', border: 0, padding: 0, cursor: 'pointer',
              color: active ? Z.accent : Z.borderStrong,
              transition: 'transform 0.12s cubic-bezier(.3,1.5,.4,1)',
              transform: hover === n ? 'scale(1.2)' : 'scale(1)',
            }}>
            <Icon name="star" size={size} stroke={1.5} style={{
              fill: active ? Z.accent : 'none',
            }} />
          </button>
        );
      })}
    </div>
  );
}

// Make available globally
Object.assign(window, {
  Z, Icon, Bolt, Poster,
  TopNav, TabBar, ZButton, Badge, MetaRow, StarRating,
});
