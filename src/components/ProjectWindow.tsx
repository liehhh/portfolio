'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Figure, Media, Project } from '@/content/portfolio';

// Each project opens like launching an app on an early-2000s Mac:
// outline "zoom rects" fly from the thumbnail to where the window lands,
// then the window appears. Drag it by the title bar. Red closes, yellow
// rolls it up into the title bar (window shade), green zooms. Several
// can be open at once; clicking one brings it to the front.

const MOBILE = '(max-width: 640px)';
const RECTS = 6;
const LAUNCH_MS = 380;

export interface Rect { x: number; y: number; w: number; h: number }

function ZoomRects({ from, to }: { from: Rect; to: Rect }) {
  return (
    <div className="zoom-rects" aria-hidden="true">
      {Array.from({ length: RECTS }, (_, i) => (
        <span
          key={i}
          style={
            {
              '--x0': `${from.x}px`,
              '--y0': `${from.y}px`,
              '--w0': `${from.w}px`,
              '--h0': `${from.h}px`,
              '--x1': `${to.x}px`,
              '--y1': `${to.y}px`,
              '--w1': `${to.w}px`,
              '--h1': `${to.h}px`,
              animationDelay: `${i * 35}ms`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

// Inline cross-links in project copy: [label](project:slug) opens that project's window.
function RichText({ text, onNavigate }: { text: string; onNavigate: (slug: string) => void }) {
  const parts = text.split(/(\[[^\]]+\]\(project:[a-z0-9-]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = /^\[([^\]]+)\]\(project:([a-z0-9-]+)\)$/.exec(part);
        if (!m) return part;
        return (
          <a key={i} href={`#/work/${m[2]}`} onClick={(e) => { e.preventDefault(); onNavigate(m[2]); }}>
            {m[1]}
          </a>
        );
      })}
    </>
  );
}

function MediaItem({ m, lead, onEnlarge }: { m: Media; lead?: boolean; onEnlarge: (m: Media) => void }) {
  if (m.type === 'image') {
    return (
      <button type="button" className="zoomable" onClick={() => onEnlarge(m)} aria-label={`Enlarge: ${m.alt}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={m.src} alt={m.alt} loading={lead ? 'eager' : 'lazy'} />
      </button>
    );
  }
  return <video src={m.src} controls muted loop playsInline preload="auto" aria-label={m.alt} />;
}

function Lightbox({ m, onClose }: { m: Media; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = box.current;
    closeBtn.current?.focus();
    // real fullscreen where the browser allows it (not iOS Safari); the overlay covers the viewport either way
    el?.requestFullscreen?.().catch(() => {});
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const onFs = () => {
      if (!document.fullscreenElement) onClose();
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('fullscreenchange', onFs);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('fullscreenchange', onFs);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
  }, [onClose]);

  return (
    <div ref={box} className="lightbox" role="dialog" aria-label={m.alt}>
      <button ref={closeBtn} type="button" className="lightbox-close" onClick={onClose}>
        [close]
      </button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={m.src} alt={m.alt} onClick={onClose} />
    </div>
  );
}

function Figures({ figs }: { figs: Figure[] }) {
  return (
    <>
      {figs.map((f) => (
        <div key={f.caption} className="win-fig">
          <div className="lbl">{f.caption.replace(/^\(Fig\. [0-9a-z]+\)\s*/i, '')}:</div>
          {f.type === 'flow' && (
            <>
              <ol className="fig-flow">
                {f.steps.map((s) => (
                  <li key={s.label}>
                    <b>{s.label}</b>
                    {s.detail && <span className="muted"> — {s.detail}</span>}
                  </li>
                ))}
              </ol>
              {f.aside && <p className="muted fig-aside">{f.aside}</p>}
            </>
          )}
          {f.type === 'list' && (
            <ul className="win-list">
              {f.items.map((i) => (
                <li key={i.label}>
                  <b>{i.label}</b> <span className="muted">— {i.detail}</span>
                </li>
              ))}
            </ul>
          )}
          {f.type === 'stats' && (
            <>
              <dl className="fig-stats">
                {f.items.map((i) => (
                  <div key={i.label}>
                    <dd>{i.value}</dd>
                    <dt>{i.label}</dt>
                  </div>
                ))}
              </dl>
              {f.footnote && <p className="muted fig-aside">{f.footnote}</p>}
            </>
          )}
          {f.type === 'image' && (
            <figure className="fig-icon">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.src} alt={f.alt} width={96} height={96} />
              {f.label && <figcaption className="muted">{f.label}</figcaption>}
            </figure>
          )}
        </div>
      ))}
    </>
  );
}

interface Props {
  project: Project;
  index: number;
  z: number;
  active: boolean;
  onFocus: () => void;
  onClose: () => void;
  onNavigate: (slug: string, from: Rect) => void;
  origin: Rect | null;
}

export default function ProjectWindow({ project, index, z, active, onFocus, onClose, onNavigate, origin }: Props) {
  const win = useRef<HTMLDivElement>(null);
  const drag = useRef<{ dx: number; dy: number } | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [launching, setLaunching] = useState(true);
  const [shaded, setShaded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [full, setFull] = useState<Media | null>(null);
  const closeFull = useCallback(() => setFull(null), []);
  const titleId = `win-title-${index}`;
  const lead = project.media?.[0];
  const rest = project.media?.slice(1) ?? [];
  const f = project.featured;
  const go = (slug: string) => {
    const r = win.current?.getBoundingClientRect();
    onNavigate(slug, { x: r?.left ?? 0, y: r?.top ?? 0, w: r?.width ?? 0, h: r?.height ?? 0 });
  };

  // measure, then place: centred, each new window a little lower and to the right
  useLayoutEffect(() => {
    const el = win.current;
    if (!el) return;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const step = (index % 6) * 26;
    const mobile = window.matchMedia(MOBILE).matches;
    setSize({ w, h });
    setPos({
      x: mobile ? 8 : Math.max(8, (window.innerWidth - w) / 2 + step),
      y: mobile ? 8 : Math.max(8, Math.min((window.innerHeight - h) / 2, 90) + step),
    });
  }, [index]);

  // the launch: zoom rects first, then the window
  useEffect(() => {
    if (!pos) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => setLaunching(false), reduce || !origin ? 0 : LAUNCH_MS);
    return () => clearTimeout(t);
    // run once, when the window is first placed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pos !== null]);

  useEffect(() => {
    if (!launching) win.current?.querySelector<HTMLElement>('.win-close')?.focus({ preventScroll: true });
  }, [launching]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && win.current?.contains(document.activeElement)) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  function down(e: React.PointerEvent<HTMLDivElement>) {
    if (!pos || e.button !== 0 || (e.target as HTMLElement).closest('button') || window.matchMedia(MOBILE).matches) return;
    onFocus();
    drag.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function move(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || !win.current) return;
    const w = win.current.offsetWidth;
    setPos({
      x: Math.min(Math.max(e.clientX - d.dx, 40 - w), window.innerWidth - 40),
      y: Math.min(Math.max(e.clientY - d.dy, 0), window.innerHeight - 30),
    });
  }

  function up() {
    drag.current = null;
  }

  const placed = pos !== null && size !== null;
  const visible = placed && !launching;

  return (
    <>
      {placed && launching && origin && <ZoomRects from={origin} to={{ ...pos, ...size }} />}
      <div
        ref={win}
        className={`mac-window${shaded ? ' is-shaded' : ''}${zoomed ? ' is-zoomed' : ''}${visible ? ' is-open' : ''}${active ? ' is-active' : ''}`}
        style={{ zIndex: z, left: pos ? pos.x : 0, top: pos ? pos.y : 0, visibility: visible ? 'visible' : 'hidden' }}
        role="dialog"
        aria-labelledby={titleId}
        onPointerDown={onFocus}
      >
        <div className="titlebar" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onDoubleClick={() => setShaded(!shaded)}>
          <div className="lights">
            <button type="button" className="light red win-close" aria-label="Close" onClick={onClose}>
              <span aria-hidden="true">×</span>
            </button>
            <button type="button" className="light yellow" aria-label={shaded ? 'Unroll window' : 'Roll up window'} aria-pressed={shaded} onClick={() => setShaded(!shaded)}>
              <span aria-hidden="true">−</span>
            </button>
            <button type="button" className="light green" aria-label={zoomed ? 'Shrink window' : 'Zoom window'} aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>
              <span aria-hidden="true">+</span>
            </button>
          </div>
          <h2 id={titleId} className="win-title">
            {project.title}
          </h2>
        </div>

        {!shaded && (
          <div className="win-body">
            <div className="win-image">{lead ? <MediaItem m={lead} lead onEnlarge={setFull} /> : <span>[ {project.statusNote ?? 'no public preview'} ]</span>}</div>
            {rest.length > 0 && (
              <div className="win-gallery">
                {rest.map((m) => (
                  <MediaItem key={m.src} m={m} onEnlarge={setFull} />
                ))}
              </div>
            )}
            <div className="win-text">
              <div className="meta">
                {project.no} · {project.platform} · {project.discipline}
                {project.org && <> · built at {project.org}</>}
                {project.status && <> · {project.status}</>}
              </div>
              <p><RichText text={project.summary} onNavigate={go} /></p>
              {project.focus && <p><RichText text={project.focus} onNavigate={go} /></p>}
              {project.context && <p className="muted"><RichText text={project.context} onNavigate={go} /></p>}
              {f && (
                <dl className="win-dl">
                  <dt>Role</dt>
                  <dd>{f.role}</dd>
                  <dt>Outcome</dt>
                  <dd>{f.outcome}</dd>
                </dl>
              )}
              <div className="lbl">What I built:</div>
              <ul className="win-list">
                {project.contributions.map((h) => (
                  <li key={h}><RichText text={h} onNavigate={go} /></li>
                ))}
              </ul>
              {f && <Figures figs={f.figures} />}
              <ul className="tags" aria-label="Built with">
                {project.technologies.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="win-status">
              <span>{project.technologies.length} technologies</span>
              <span className="project-links">
                {project.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${project.title}: ${l.label}${l.note ? ` (${l.note})` : ''}`}>
                    [{l.label}]
                  </a>
                ))}
              </span>
            </div>
          </div>
        )}
      </div>
      {full && <Lightbox m={full} onClose={closeFull} />}
    </>
  );
}
