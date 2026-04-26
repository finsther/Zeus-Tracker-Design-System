// Zeus Tracker — Mobile screens

// ── Home screen ─────────────────────────────────────────────
function HomeScreen({ onOpenTitle }) {
  const continueWatching = [
    { slug: 'severance', title: 'Severance', ep: 'S02 · E04', progress: 0.42 },
    { slug: 'past', title: 'The Last of Us', ep: 'S02 · E01', progress: 0.18 },
  ];
  const featured = { slug: 'dune', title: 'Dune: Part Two', meta: ['2024', '2h 46m', 'Ciencia ficción'], rating: '9.2' };
  const recommended = [
    { slug: 'brutalist', title: 'The Brutalist', meta: '2024 · 3h 35m' },
    { slug: 'anora', title: 'Anora', meta: '2024 · 2h 19m' },
    { slug: 'challengers', title: 'Challengers', meta: '2024 · 2h 11m' },
    { slug: 'substance', title: 'The Substance', meta: '2024 · 2h 20m' },
  ];

  return (
    <div style={{ paddingBottom: 20 }}>
      {/* Featured hero */}
      <div style={{ position: 'relative', aspectRatio: '3/4', marginBottom: 24 }}>
        <Poster slug={featured.slug} title={featured.title} radius={0} style={{ aspectRatio: '3/4' }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(11,13,18,0) 0%, rgba(11,13,18,0.3) 50%, rgba(11,13,18,0.95) 92%, rgba(11,13,18,1) 100%)',
        }} />
        <div style={{
          position: 'absolute', left: 20, right: 20, bottom: 24,
          display: 'flex', flexDirection: 'column', gap: 10,
        }}>
          <Badge tone="featured" style={{ alignSelf: 'flex-start' }}>⚡ Destacada esta semana</Badge>
          <div style={{
            fontFamily: Z.fontDisplay, fontWeight: 600, fontSize: 38, lineHeight: 1.02,
            letterSpacing: '-0.03em', color: Z.fg,
          }}>{featured.title}</div>
          <MetaRow items={featured.meta} />
          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            <ZButton variant="primary" icon="play" onClick={() => onOpenTitle(featured)}>Reproducir</ZButton>
            <ZButton variant="secondary" icon="bookmark">Guardar</ZButton>
          </div>
        </div>
      </div>

      {/* Continue watching */}
      <SectionTitle eyebrow="Continúa viendo" />
      <div style={{ display: 'flex', gap: 12, padding: '0 20px', overflowX: 'auto', scrollbarWidth: 'none' }}>
        {continueWatching.map(t => (
          <div key={t.slug} style={{ minWidth: 220, flex: '0 0 auto' }} onClick={() => onOpenTitle(t)}>
            <Poster slug={t.slug} title={t.title} style={{ aspectRatio: '16/9' }}>
              <div style={{
                position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 22, background: 'rgba(11,13,18,0.7)',
                  backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: Z.fg,
                }}><Icon name="play" size={20} stroke={2} /></div>
              </div>
              <div style={{
                position: 'absolute', left: 0, right: 0, bottom: 0, height: 3,
                background: 'rgba(255,255,255,0.2)',
              }}>
                <div style={{ width: `${t.progress * 100}%`, height: '100%', background: Z.accent }} />
              </div>
            </Poster>
            <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ fontFamily: Z.fontBody, fontSize: 14, fontWeight: 600, color: Z.fg }}>{t.title}</span>
              <span style={{ fontFamily: Z.fontMono, fontSize: 11, color: Z.fgMuted, letterSpacing: 0.3 }}>{t.ep}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recommended grid */}
      <SectionTitle eyebrow="Recomendadas para ti" style={{ marginTop: 32 }} />
      <div style={{ padding: '0 20px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
        {recommended.map(t => (
          <div key={t.slug} onClick={() => onOpenTitle(t)} style={{ cursor: 'pointer' }}>
            <Poster slug={t.slug} title={t.title} />
            <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ fontFamily: Z.fontDisplay, fontSize: 15, fontWeight: 600, color: Z.fg, letterSpacing: '-0.01em' }}>{t.title}</span>
              <span style={{ fontFamily: Z.fontMono, fontSize: 11, color: Z.fgMuted }}>{t.meta}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionTitle({ eyebrow, style }) {
  return (
    <div style={{
      padding: '0 20px', marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...style,
    }}>
      <span style={{
        fontFamily: Z.fontBody, fontSize: 12, fontWeight: 600, letterSpacing: 0.1,
        textTransform: 'uppercase', color: Z.fgMuted,
      }}>{eyebrow}</span>
      <span style={{ color: Z.fgSubtle }}><Icon name="arrow-right" size={16} /></span>
    </div>
  );
}

// ── Search screen ────────────────────────────────────────────
function SearchScreen() {
  const [q, setQ] = React.useState('');
  const recent = ['Anora', 'Severance', 'Dune', 'The Bear'];
  const results = [
    { slug: 'dune', title: 'Dune: Part Two', year: '2024', kind: 'Película' },
    { slug: 'severance', title: 'Severance', year: '2022–', kind: 'Serie' },
    { slug: 'anora', title: 'Anora', year: '2024', kind: 'Película' },
  ];
  const filtered = q ? results.filter(r => r.title.toLowerCase().includes(q.toLowerCase())) : [];

  return (
    <div style={{ padding: '8px 20px 20px' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        background: Z.elev1, border: `1px solid ${Z.borderStrong}`,
        borderRadius: 10, padding: '10px 14px', marginBottom: 20,
      }}>
        <Icon name="search" size={18} color={Z.fgMuted} />
        <input autoFocus value={q} onChange={e => setQ(e.target.value)}
          placeholder="Buscar películas o series…"
          style={{
            flex: 1, background: 'transparent', border: 0, outline: 0,
            fontFamily: Z.fontBody, fontSize: 15, color: Z.fg,
          }} />
        {q && <button onClick={() => setQ('')} style={{ background: 'transparent', border: 0, color: Z.fgMuted, cursor: 'pointer' }}>
          <Icon name="x" size={18} />
        </button>}
      </div>

      {!q && (
        <div>
          <SectionTitle eyebrow="Búsquedas recientes" style={{ padding: 0, marginBottom: 10 }} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {recent.map(r => (
              <div key={r} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0',
                borderBottom: `1px solid ${Z.border}`,
              }}>
                <Icon name="clock" size={16} color={Z.fgSubtle} />
                <span style={{ flex: 1, color: Z.fg, fontSize: 14 }}>{r}</span>
                <Icon name="arrow-up-left" size={16} color={Z.fgSubtle} />
              </div>
            ))}
          </div>
        </div>
      )}

      {q && (
        <div>
          {filtered.length === 0 ? (
            <div style={{ color: Z.fgMuted, textAlign: 'center', padding: 40, fontSize: 14 }}>
              Sin resultados para "{q}".
            </div>
          ) : filtered.map(r => (
            <div key={r.slug} style={{
              display: 'flex', gap: 12, padding: '10px 0', alignItems: 'center',
              borderBottom: `1px solid ${Z.border}`,
            }}>
              <div style={{ width: 48, height: 72, flexShrink: 0 }}>
                <Poster slug={r.slug} title={r.title} radius={6} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: Z.fontDisplay, fontWeight: 600, fontSize: 15, color: Z.fg }}>{r.title}</div>
                <div style={{ fontSize: 12, color: Z.fgMuted }}>{r.kind} · {r.year}</div>
              </div>
              <button style={{ background: 'transparent', border: `1px solid ${Z.borderStrong}`, borderRadius: 8, padding: 8, color: Z.fgMuted, cursor: 'pointer' }}>
                <Icon name="bookmark" size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Detail screen ────────────────────────────────────────────
function DetailScreen({ title, onBack }) {
  const t = title || { slug: 'dune', title: 'Dune: Part Two' };
  const [status, setStatus] = React.useState('none'); // none | saved | watched
  const [rating, setRating] = React.useState(0);

  return (
    <div style={{ paddingBottom: 24 }}>
      {/* Full-bleed backdrop */}
      <div style={{ position: 'relative', aspectRatio: '3/4' }}>
        <Poster slug={t.slug} title={t.title} radius={0} style={{ aspectRatio: '3/4' }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(11,13,18,0.3) 0%, rgba(11,13,18,0) 30%, rgba(11,13,18,0.3) 60%, rgba(11,13,18,1) 100%)',
        }} />
        {/* back button overlay */}
        <button onClick={onBack} style={{
          position: 'absolute', top: 12, left: 12,
          width: 36, height: 36, borderRadius: 18,
          background: 'rgba(11,13,18,0.55)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
          border: 0, color: Z.fg, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><Icon name="chevron-left" size={20} /></button>
        <button style={{
          position: 'absolute', top: 12, right: 12,
          width: 36, height: 36, borderRadius: 18,
          background: 'rgba(11,13,18,0.55)', backdropFilter: 'blur(12px)',
          border: 0, color: Z.fg, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><Icon name="share" size={18} /></button>

        <div style={{ position: 'absolute', left: 20, right: 20, bottom: 20 }}>
          <Badge tone="featured" style={{ marginBottom: 10 }}>⚡ 9.2 · Rating Zeus</Badge>
          <div style={{
            fontFamily: Z.fontDisplay, fontWeight: 600, fontSize: 36, lineHeight: 1,
            letterSpacing: '-0.03em', color: Z.fg,
          }}>{t.title}</div>
          <MetaRow items={['2024', '2h 46m', 'Ciencia ficción', 'Denis Villeneuve']} style={{ marginTop: 8 }} />
        </div>
      </div>

      {/* Action bar */}
      <div style={{ padding: '20px', display: 'flex', gap: 10 }}>
        <ZButton variant={status === 'watched' ? 'primary' : 'secondary'}
          icon={status === 'watched' ? 'check' : 'check'}
          onClick={() => setStatus(status === 'watched' ? 'none' : 'watched')}
          fullWidth>
          {status === 'watched' ? 'Vista' : 'Marcar como vista'}
        </ZButton>
        <ZButton variant="secondary"
          icon={status === 'saved' ? 'bookmark-check' : 'bookmark'}
          onClick={() => setStatus(status === 'saved' ? 'none' : 'saved')}
          style={{ minWidth: 44 }}
        />
      </div>

      {/* Rating row */}
      <div style={{ padding: '0 20px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: Z.fontBody, fontSize: 12, fontWeight: 600, color: Z.fgMuted, letterSpacing: 0.1, textTransform: 'uppercase', marginBottom: 6 }}>Tu calificación</div>
          <StarRating value={rating} onChange={setRating} size={26} />
        </div>
      </div>

      {/* Synopsis */}
      <div style={{ padding: '0 20px' }}>
        <p style={{
          fontFamily: Z.fontBody, fontSize: 14, lineHeight: 1.55, color: Z.fg, margin: 0,
        }}>
          Paul Atreides se une a los Fremen para vengar la muerte de su familia mientras intenta evitar el oscuro
          futuro que solo él puede prever. Una segunda parte de proporciones épicas que expande el universo de Herbert
          sin perder el aliento íntimo del primer capítulo.
        </p>
      </div>

      {/* Cast */}
      <SectionTitle eyebrow="Reparto" style={{ marginTop: 24 }} />
      <div style={{ padding: '0 20px', display: 'flex', gap: 14, overflowX: 'auto', scrollbarWidth: 'none' }}>
        {['Timothée Chalamet', 'Zendaya', 'Rebecca Ferguson', 'Javier Bardem', 'Austin Butler'].map(name => (
          <div key={name} style={{ minWidth: 72, textAlign: 'center' }}>
            <div style={{
              width: 64, height: 64, borderRadius: '50%', background: Z.elev1, border: `1px solid ${Z.border}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: Z.fontDisplay, fontSize: 20, fontWeight: 600, color: Z.fgMuted, margin: '0 auto',
            }}>
              {name.split(' ').map(n => n[0]).slice(0, 2).join('')}
            </div>
            <div style={{ marginTop: 6, fontSize: 11, color: Z.fgMuted, lineHeight: 1.2 }}>{name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Watchlist ───────────────────────────────────────────────
function WatchlistScreen() {
  const [tab, setTab] = React.useState('saved');
  const data = {
    saved:    [{ slug: 'brutalist', title: 'The Brutalist', meta: '2024 · 3h 35m' }, { slug: 'anora', title: 'Anora', meta: '2024 · 2h 19m' }, { slug: 'past', title: 'Past Lives', meta: '2023 · 1h 46m' }, { slug: 'kinds', title: 'Kinds of Kindness', meta: '2024 · 2h 44m' }],
    watching: [{ slug: 'severance', title: 'Severance', meta: 'S02 · E04' }, { slug: 'past', title: 'The Last of Us', meta: 'S02 · E01' }],
    watched:  [{ slug: 'dune', title: 'Dune: Part Two', meta: 'Vista 12 abr', rating: 5 }, { slug: 'challengers', title: 'Challengers', meta: 'Vista 3 abr', rating: 4 }, { slug: 'substance', title: 'The Substance', meta: 'Vista 29 mar', rating: 4 }, { slug: 'civilwar', title: 'Civil War', meta: 'Vista 18 mar', rating: 3 }],
  };

  return (
    <div style={{ padding: '8px 20px 20px' }}>
      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 20, background: Z.elev1, padding: 4, borderRadius: 10 }}>
        {[['saved', 'Guardadas'], ['watching', 'Viendo'], ['watched', 'Vistas']].map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} style={{
            flex: 1, background: tab === k ? Z.bg : 'transparent',
            color: tab === k ? Z.fg : Z.fgMuted, border: 0, padding: '8px 10px', borderRadius: 8,
            fontFamily: Z.fontBody, fontSize: 13, fontWeight: 600, cursor: 'pointer',
            transition: 'all .15s ease',
          }}>{l}</button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {data[tab].map(t => (
          <div key={t.slug} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{ width: 56, height: 84, flexShrink: 0 }}>
              <Poster slug={t.slug} title={t.title} radius={8} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: Z.fontDisplay, fontWeight: 600, fontSize: 16, color: Z.fg, letterSpacing: '-0.01em' }}>{t.title}</div>
              <div style={{ fontSize: 12, color: Z.fgMuted, fontFamily: Z.fontMono, marginTop: 2 }}>{t.meta}</div>
              {t.rating && (
                <div style={{ marginTop: 6 }}>
                  <StarRating value={t.rating} size={14} />
                </div>
              )}
            </div>
            <button style={{ background: 'transparent', border: 0, color: Z.fgSubtle, cursor: 'pointer', padding: 6 }}>
              <Icon name="more-horizontal" size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Stats screen ────────────────────────────────────────────
function StatsScreen() {
  const months = [
    { m: 'Ene', count: 8 }, { m: 'Feb', count: 12 }, { m: 'Mar', count: 9 },
    { m: 'Abr', count: 14 }, { m: 'May', count: 6 }, { m: 'Jun', count: 10 },
  ];
  const max = Math.max(...months.map(m => m.count));

  return (
    <div style={{ padding: '8px 20px 20px' }}>
      {/* Big number */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ color: Z.fgMuted, fontSize: 12, fontWeight: 600, letterSpacing: 0.2, textTransform: 'uppercase', marginBottom: 8 }}>Tu año en pantalla</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <span style={{ fontFamily: Z.fontDisplay, fontSize: 76, fontWeight: 600, color: Z.accent, letterSpacing: '-0.04em', lineHeight: 1 }}>142</span>
          <span style={{ color: Z.fgMuted, fontSize: 14 }}>películas · 34 series</span>
        </div>
        <div style={{ marginTop: 8, color: Z.fgMuted, fontSize: 13 }}>
          = <span style={{ fontFamily: Z.fontMono, color: Z.fg }}>14d 6h</span> frente a la pantalla.
        </div>
      </div>

      {/* Chart */}
      <div style={{ background: Z.elev1, border: `1px solid ${Z.border}`, borderRadius: 14, padding: 20, marginBottom: 20 }}>
        <div style={{ color: Z.fgMuted, fontSize: 12, fontWeight: 600, marginBottom: 16, textTransform: 'uppercase', letterSpacing: 0.2 }}>Este semestre</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, height: 120 }}>
          {months.map(m => (
            <div key={m.m} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <div style={{ width: '100%', flex: 1, display: 'flex', alignItems: 'flex-end' }}>
                <div style={{ width: '100%', height: `${(m.count / max) * 100}%`, background: Z.accent, borderRadius: 4, minHeight: 4 }} />
              </div>
              <div style={{ fontSize: 11, color: Z.fgMuted, fontFamily: Z.fontMono }}>{m.m}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Top genres */}
      <div style={{ background: Z.elev1, border: `1px solid ${Z.border}`, borderRadius: 14, padding: 20 }}>
        <div style={{ color: Z.fgMuted, fontSize: 12, fontWeight: 600, marginBottom: 14, textTransform: 'uppercase', letterSpacing: 0.2 }}>Géneros favoritos</div>
        {[
          { g: 'Drama', pct: 0.38, n: 54 },
          { g: 'Ciencia ficción', pct: 0.26, n: 37 },
          { g: 'Thriller', pct: 0.18, n: 26 },
          { g: 'Comedia', pct: 0.12, n: 17 },
        ].map(row => (
          <div key={row.g} style={{ marginBottom: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ color: Z.fg, fontSize: 13, fontWeight: 500 }}>{row.g}</span>
              <span style={{ color: Z.fgMuted, fontSize: 12, fontFamily: Z.fontMono }}>{row.n}</span>
            </div>
            <div style={{ height: 6, background: Z.bg, borderRadius: 3, overflow: 'hidden' }}>
              <div style={{ width: `${row.pct * 100}%`, height: '100%', background: Z.accent }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Profile ────────────────────────────────────────────────
function ProfileScreen() {
  return (
    <div style={{ padding: '24px 20px 20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28 }}>
        <div style={{
          width: 72, height: 72, borderRadius: '50%',
          background: `linear-gradient(135deg, ${Z.accent}, ${Z.cinema})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: Z.fontDisplay, fontSize: 28, fontWeight: 700, color: Z.bg,
        }}>F</div>
        <div>
          <div style={{ fontFamily: Z.fontDisplay, fontSize: 22, fontWeight: 600, color: Z.fg, letterSpacing: '-0.02em' }}>finsther</div>
          <div style={{ color: Z.fgMuted, fontSize: 13 }}>Desde abril 2025 · 142 vistas</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 24 }}>
        {[['142', 'Vistas'], ['37', 'En lista'], ['12', 'Amigos']].map(([n, l]) => (
          <div key={l} style={{ background: Z.elev1, border: `1px solid ${Z.border}`, borderRadius: 12, padding: 14, textAlign: 'center' }}>
            <div style={{ fontFamily: Z.fontDisplay, fontSize: 24, fontWeight: 600, color: Z.fg }}>{n}</div>
            <div style={{ color: Z.fgMuted, fontSize: 11, fontWeight: 500, marginTop: 2 }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ background: Z.elev1, border: `1px solid ${Z.border}`, borderRadius: 12, overflow: 'hidden' }}>
        {[
          ['bell', 'Notificaciones'],
          ['lock', 'Privacidad'],
          ['palette', 'Tema'],
          ['life-buoy', 'Ayuda'],
          ['log-out', 'Cerrar sesión'],
        ].map(([icon, label], i, arr) => (
          <div key={label} style={{
            display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px',
            borderBottom: i < arr.length - 1 ? `1px solid ${Z.border}` : 'none',
          }}>
            <Icon name={icon} size={18} color={Z.fgMuted} />
            <span style={{ flex: 1, color: Z.fg, fontSize: 14 }}>{label}</span>
            <Icon name="chevron-right" size={16} color={Z.fgSubtle} />
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { HomeScreen, SearchScreen, DetailScreen, WatchlistScreen, StatsScreen, ProfileScreen });
