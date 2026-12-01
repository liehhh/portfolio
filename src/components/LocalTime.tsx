'use client';

import { useEffect, useState } from 'react';

// Live clock in Beka's time zone, and a guess at whether they're awake.
export default function LocalTime({ timeZone }: { timeZone: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const first = setTimeout(() => setNow(new Date()), 0);
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  if (!now) {
    return (
      <div className="muted">
        local time:
        <br />
        <b className="ink">--:--</b>
      </div>
    );
  }

  const time = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' }).format(now);
  const hour = Number(new Intl.DateTimeFormat('en-GB', { timeZone, hour: 'numeric', hourCycle: 'h23' }).format(now));
  const status = hour >= 2 && hour < 9 ? 'probably asleep' : hour >= 22 || hour < 2 ? 'probably still up' : 'probably around';

  return (
    <div className="muted">
      local time:
      <br />
      <time className="ink" dateTime={now.toISOString()}>
        <b>{time}</b>
      </time>{' '}
      <span>({status})</span>
    </div>
  );
}
