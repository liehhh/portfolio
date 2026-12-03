'use client';

import { useCallback, useState } from 'react';
import { profile, projects } from '@/content/portfolio';
import Bar from './Bar';
import ProjectWindow, { type Rect } from './ProjectWindow';

interface Open { i: number; origin: Rect }

export default function Work() {
  // open windows, back to front
  const [open, setOpen] = useState<Open[]>([]);

  function openProject(i: number, e: React.MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const origin = { x: r.left, y: r.top, w: r.width, h: r.height };
    setOpen((list) => [...list.filter((w) => w.i !== i), { i, origin }]);
  }

  const openBySlug = useCallback((slug: string, origin: Rect) => {
    const i = projects.findIndex((p) => p.slug === slug);
    if (i >= 0) setOpen((list) => [...list.filter((w) => w.i !== i), { i, origin }]);
  }, []);

  const focus = useCallback((i: number) => {
    setOpen((list) => {
      const w = list.find((x) => x.i === i);
      return !w || list[list.length - 1]?.i === i ? list : [...list.filter((x) => x.i !== i), w];
    });
  }, []);

  const close = useCallback((i: number) => {
    setOpen((list) => list.filter((w) => w.i !== i));
    document.getElementById(`project-${i}`)?.focus();
  }, []);

  return (
    <section id="work" className="stack">
      <Bar source="Work" link={profile.github ? { label: 'github', href: profile.github } : undefined}>
        {profile.name}&apos;s Selected Work
      </Bar>
      <div className="work-grid">
        {projects.map((p, i) => {
          const m = p.media?.[0];
          return (
            <article key={p.slug} className="project">
              <button type="button" id={`project-${i}`} className="thumb" onClick={(e) => openProject(i, e)} aria-label={`Open ${p.title}`}>
                {m?.type === 'image' && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={m.src} alt="" loading="lazy" />
                )}
                {m?.type === 'video' && <video src={m.src} muted playsInline preload="auto" aria-hidden="true" />}
                {!m && <span>[ {p.title} ]</span>}
                <span className="thumb-hint" aria-hidden="true">[open]</span>
              </button>
              <h3>{p.title}</h3>
              <div className="meta">
                {p.no} · {p.kind}
                {p.org && <> · at {p.org}</>}
                {p.status && <> · {p.status}</>}
              </div>
              <p>{p.blurb}</p>
              <ul className="tags" aria-label="Built with">
                {p.technologies.slice(0, 5).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="project-links">
                <button type="button" className="link-btn" onClick={(e) => openProject(i, e)}>
                  [open]
                </button>
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${p.title}: ${l.label}${l.note ? ` (${l.note})` : ''}`}>
                    [{l.kind === 'download' ? l.label.replace('Download for ', '') : l.label.toLowerCase()}]
                  </a>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      {open.map((w, z) => (
        <ProjectWindow
          key={w.i}
          index={w.i}
          project={projects[w.i]}
          origin={w.origin}
          z={100 + z}
          active={z === open.length - 1}
          onFocus={() => focus(w.i)}
          onClose={() => close(w.i)}
          onNavigate={openBySlug}
        />
      ))}
    </section>
  );
}
