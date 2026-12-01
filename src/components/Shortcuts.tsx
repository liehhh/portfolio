'use client';

import { useEffect, useRef, useState } from 'react';

// j / k jump between sections, ? opens this box, esc closes it.
const SECTIONS = ['work', 'about', 'cv', 'layout'];

function typing(el: EventTarget | null) {
  const t = el as HTMLElement | null;
  return !!t && (t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName));
}

function jump(dir: number) {
  const tops = SECTIONS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
  const y = window.scrollY + 80;
  const current = tops.findLastIndex((el) => el.offsetTop <= y);
  const next = tops[Math.min(Math.max(current + dir, 0), tops.length - 1)];
  next?.scrollIntoView({ block: 'start' });
  next?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
}

export default function Shortcuts() {
  const [open, setOpen] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey || typing(e.target)) return;
      if (e.key === '?') setOpen((o) => !o);
      else if (e.key === 'Escape') setOpen(false);
      else if (e.key === 'j') jump(1);
      else if (e.key === 'k') jump(-1);
      else if (e.key === 't') window.scrollTo({ top: 0 });
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (open) closeBtn.current?.focus();
  }, [open]);

  if (!open) return null;

  return (
    <div className="shortcuts box" role="dialog" aria-label="Keyboard shortcuts">
      <div className="bar">
        <h2>keyboard</h2>
        <button type="button" ref={closeBtn} className="bar-btn" onClick={() => setOpen(false)}>
          [close]
        </button>
      </div>
      <table>
        <tbody>
          <tr><td><kbd>j</kbd></td><td>next section</td></tr>
          <tr><td><kbd>k</kbd></td><td>previous section</td></tr>
          <tr><td><kbd>t</kbd></td><td>back to top</td></tr>
          <tr><td><kbd>?</kbd></td><td>this box</td></tr>
          <tr><td><kbd>esc</kbd></td><td>close it</td></tr>
        </tbody>
      </table>
    </div>
  );
}
