'use client';

import { useEffect, useRef, useState } from 'react';
import Bar from './Bar';

// The colours stay lavender. What's left to play with: stop the train,
// or write your own CSS. Everything is saved in your browser only.
const KEY = 'beka-layout';
const DEFAULT = { train: true, css: '' };
type State = typeof DEFAULT;

function read(): State {
  try {
    return { ...DEFAULT, ...JSON.parse(localStorage.getItem(KEY) ?? 'null') };
  } catch {
    return DEFAULT;
  }
}

export default function Layouts() {
  const [state, setState] = useState<State>(DEFAULT);
  const loaded = useRef(false);
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch }));

  useEffect(() => {
    const t = setTimeout(() => {
      setState(read());
      loaded.current = true;
    }, 0);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    document.documentElement.dataset.train = state.train ? 'on' : 'off';
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage blocked: the choice lasts for this visit */
    }
  }, [state]);

  return (
    <section id="layout" className="stack">
      <Bar source="Layouts">Beka&apos;s Layout</Bar>
      <div className="layouts">
        <label className="check">
          <input type="checkbox" checked={state.train} onChange={(e) => set({ train: e.target.checked })} />
          the train is moving <span className="muted">(the background)</span>
        </label>

        <details className="custom-css">
          <summary>write your own css</summary>
          <label htmlFor="custom-css" className="sr-only">
            Custom CSS
          </label>
          <textarea
            id="custom-css"
            rows={6}
            spellCheck={false}
            placeholder={'/* try: */\n.bar { background: #3a1020; }\nbody { letter-spacing: 1px; }'}
            value={state.css}
            onChange={(e) => set({ css: e.target.value })}
          />
          <button type="button" onClick={() => set({ css: '', train: true })}>
            reset everything
          </button>
        </details>
      </div>
      <style>{state.css}</style>
    </section>
  );
}
