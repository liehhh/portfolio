"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/portfolio";

// Real numbers from the Performance API: how long this visit took to load
// and how much it transferred.
function measure() {
  const nav = performance.getEntriesByType("navigation")[0] as
    | PerformanceNavigationTiming
    | undefined;
  if (!nav || !nav.loadEventEnd) return null;
  const files = [
    nav,
    ...(performance.getEntriesByType(
      "resource"
    ) as PerformanceResourceTiming[]),
  ];
  const bytes = files.reduce(
    (sum, f) => sum + (f.transferSize || f.encodedBodySize || 0),
    0
  );
  return { ms: Math.round(nav.loadEventEnd), kb: Math.round(bytes / 1024) };
}

export default function Footer() {
  const [stats, setStats] = useState<{ ms: number; kb: number } | null>(null);
  const [year, setYear] = useState("");

  useEffect(() => {
    const y = setTimeout(() => setYear(String(new Date().getFullYear())), 0);
    const done = () => setTimeout(() => setStats(measure()), 0);
    if (document.readyState === "complete") done();
    else window.addEventListener("load", done, { once: true });
    return () => {
      clearTimeout(y);
      window.removeEventListener("load", done);
    };
  }, []);

  return (
    <footer className="site-footer">
      <span>
        © {year || "2026"} {profile.name}
      </span>
      <span>
        {stats ? `this visit: ${stats.ms}ms · ${stats.kb}kb` : "measuring…"} ·
        press <kbd>?</kbd>
      </span>
    </footer>
  );
}
