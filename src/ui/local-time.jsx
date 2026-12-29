'use client';
import { useSyncExternalStore } from 'react';

const never = () => () => {};
/** True only in the browser, where the visitor's time zone is known. */
export const useInBrowser = () => useSyncExternalStore(never, () => true, () => false);

const formats = {
  full: { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' },
  date: { day: 'numeric', month: 'short', year: 'numeric' },
  time: { hour: 'numeric', minute: '2-digit' },
};

export const formatTime = (value, format = 'full') => new Intl.DateTimeFormat('en-GB', { ...formats[format], hour12: format !== 'date' ? true : undefined }).format(new Date(value));

/** Shows a time in the visitor's own time zone. The server leaves the space empty instead of guessing. */
export function LocalTime({ value, format = 'full', className }) {
  const ready = useInBrowser();
  return (
    <time dateTime={value} className={className}>
      {ready ? formatTime(value, format) : <span className="inline-block w-28" aria-hidden>&nbsp;</span>}
    </time>
  );
}
