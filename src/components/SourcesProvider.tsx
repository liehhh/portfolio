'use client';

import { createContext, useContext } from 'react';

const Ctx = createContext<Record<string, string>>({});

export function SourcesProvider({ sources, children }: { sources: Record<string, string>; children: React.ReactNode }) {
  return <Ctx.Provider value={sources}>{children}</Ctx.Provider>;
}

export const useSource = (name?: string) => {
  const all = useContext(Ctx);
  return name ? (all[name] ?? null) : null;
};
