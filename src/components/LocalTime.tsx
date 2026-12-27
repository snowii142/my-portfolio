'use client';

import { useSyncExternalStore } from 'react';

const format = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Bangkok',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 15_000);
  return () => clearInterval(id);
}

/** Current time in Bangkok, e.g. "14:05". Empty in the static HTML. */
export function LocalTime() {
  const time = useSyncExternalStore(
    subscribe,
    () => format.format(new Date()),
    () => '',
  );
  return <span className="tabular-nums">{time || '--:--'}</span>;
}
