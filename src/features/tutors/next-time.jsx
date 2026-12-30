'use client';
import { CalendarClock } from 'lucide-react';
import { canStillBook } from '@/lib/options';
import { formatTime, useInBrowser } from '@/ui/local-time';

/** The next free time. A stored page can be old, so a time that has passed is never shown. */
export function NextTime({ tutor }) {
  const inBrowser = useInBrowser();
  const current = inBrowser && tutor.nextSlot && canStillBook(tutor.nextSlot);
  return (
    <p className="flex min-h-5 items-center gap-2 text-sm">
      <CalendarClock className="size-4 shrink-0 text-accent" aria-hidden />
      {!tutor.nextSlot && <span className="text-muted">Fully booked this month</span>}
      {current && <span>Next free: <time dateTime={tutor.nextSlot} className="font-semibold">{formatTime(tutor.nextSlot)}</time></span>}
      {inBrowser && tutor.nextSlot && !current && <span>See free times</span>}
    </p>
  );
}
