'use client';

import { useEffect, useRef, useState } from 'react';
import Bar from './Bar';

// A real audio player. The track plays through an <audio> element; a Web Audio
// analyser (created on the first press of play, since browsers require a click)
// drives the chunky winamp-style visualizer.
const TRACK = {
  src: '/audio/age-of-information.mp3',
  title: 'Age of Information',
  artist: 'Evanora Unlimited (feat. Taraneh & Ivy Knight)',
};

const fmt = (s: number) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00');

export default function NowPlaying() {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audio = useRef<HTMLAudioElement>(null);
  const analyser = useRef<AnalyserNode | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  // visualizer: chunky bars
  useEffect(() => {
    const cv = canvas.current;
    const g = cv?.getContext('2d');
    if (!cv || !g) return;
    const bars = 16;
    let raf = 0;
    const data = new Uint8Array(32);
    const draw = () => {
      const w = cv.width;
      const h = cv.height;
      g.fillStyle = '#0f0d10';
      g.fillRect(0, 0, w, h);
      const a = analyser.current;
      const live = !!a && !audio.current?.paused;
      if (a && live) a.getByteFrequencyData(data);
      const bw = w / bars;
      for (let i = 0; i < bars; i++) {
        const v = live ? data[i + 1] / 255 : 0.04;
        const cells = Math.max(1, Math.round(v * 8));
        for (let c = 0; c < cells; c++) {
          g.fillStyle = c > 5 ? '#d9c4e6' : c > 3 ? '#9d84a8' : '#5a4658';
          g.fillRect(i * bw + 1, h - (c + 1) * (h / 8) + 1, bw - 2, h / 8 - 2);
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (audio.current) audio.current.volume = volume;
  }, [volume]);

  function connectAnalyser() {
    const el = audio.current;
    if (!el || analyser.current) return;
    try {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new Ctor();
      const a = ctx.createAnalyser();
      a.fftSize = 64;
      a.smoothingTimeConstant = 0.85;
      ctx.createMediaElementSource(el).connect(a).connect(ctx.destination);
      analyser.current = a;
    } catch {
      /* no analyser: the track still plays, the bars just stay idle */
    }
  }

  function toggle() {
    const el = audio.current;
    if (!el) return;
    if (el.paused) {
      connectAnalyser();
      el.play().catch(() => setPlaying(false));
    } else {
      el.pause();
    }
  }

  return (
    <section className="box" aria-label="Now playing">
      <Bar source="NowPlaying">Now Playing</Bar>
      <div className="player">
        <audio
          ref={audio}
          src={TRACK.src}
          loop
          preload="auto"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        />
        <canvas ref={canvas} width="300" height="48" className="viz" aria-hidden="true" />
        <div className="track">
          <b>{TRACK.title}</b>
          <span className="muted">{TRACK.artist}</span>
        </div>
        <div className="seek">
          <time>{fmt(time)}</time>
          <input
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={time}
            aria-label="Seek"
            onChange={(e) => {
              if (audio.current) audio.current.currentTime = Number(e.target.value);
            }}
          />
          <time>{fmt(duration)}</time>
        </div>
        <div className="player-row">
          <button type="button" className="play" onClick={toggle} aria-pressed={playing}>
            {playing ? (
              <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10"><rect width="10" height="10" fill="currentColor" /></svg>
            ) : (
              <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10"><path d="M1 0l9 5-9 5z" fill="currentColor" /></svg>
            )}
            {playing ? 'pause' : 'play'}
          </button>
          <label className="vol">
            <span>vol</span>
            <input type="range" min="0" max="1" step="0.01" value={volume} onChange={(e) => setVolume(Number(e.target.value))} />
          </label>
        </div>
      </div>
    </section>
  );
}
