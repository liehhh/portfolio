import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/** Components that offer a "[view source]" toggle. Read on the server so the page can print its own real code. */
const NAMES = ['Blurbs', 'Experience', 'Layouts', 'NowPlaying', 'Work'];

export function getSources(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const n of NAMES) {
    try {
      out[n] = readFileSync(join(process.cwd(), 'src', 'components', `${n}.tsx`), 'utf8');
    } catch {
      /* source unavailable at runtime: the toggle simply doesn't show */
    }
  }
  return out;
}
