'use client';
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { api } from '@/lib/api-client';
import { cx } from '@/lib/cx';
import { Button } from '@/ui/button';
import { formatTime } from '@/ui/local-time';
import { Skeleton } from '@/ui/misc';

const DAY = 24 * 60 * 60 * 1000;
const dayKey = (date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
const parts = [['Morning', 0, 12], ['Afternoon', 12, 17], ['Evening', 17, 24]];
const format = (date, options) => new Intl.DateTimeFormat('en-GB', options).format(date);

/** Lets the visitor choose one of the tutor's free times, shown in the visitor's own time zone. */
export function SlotPicker({ slug, type, value, onChange, reloadKey = 0 }) {
  const [result, setResult] = useState(null);
  const [week, setWeek] = useState(null);
  const [day, setDay] = useState(null);
  const [initial] = useState(value);
  const requestKey = `${slug}|${type}|${reloadKey}`;

  useEffect(() => {
    let active = true;
    const from = new Date();
    const to = new Date(from.getTime() + 31 * DAY);
    api.public(`/tutors/${slug}/slots?type=${type}&from=${from.toISOString()}&to=${to.toISOString()}`)
      .then(({ slots }) => active && setResult({ key: requestKey, slots: slots.map((iso) => new Date(iso)) }))
      .catch((error) => active && setResult({ key: requestKey, error: error.message }));
    return () => { active = false; };
  }, [slug, type, requestKey]);

  if (result?.key !== requestKey) {
    return <div role="status" aria-label="Loading free times"><Skeleton className="h-20" /><Skeleton className="mt-4 h-32" /></div>;
  }
  if (result.error) return <p role="alert" className="text-danger">{result.error}</p>;
  if (!result.slots.length) return <p className="rounded-xl bg-surface-secondary p-4">No free times in the next 30 days. Save this tutor and check again soon.</p>;

  const byDay = new Map();
  for (const slot of result.slots) {
    const key = dayKey(slot);
    byDay.set(key, [...(byDay.get(key) || []), slot]);
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dateAt = (offset) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset);
  const offsetOf = (date) => Math.round((new Date(date).setHours(0, 0, 0, 0) - today) / DAY);

  // Start at the chosen time if it is still free, otherwise at the first free day.
  const wanted = result.slots.find((slot) => slot.toISOString() === initial);
  const firstOffset = offsetOf(wanted || result.slots[0]);
  const shownWeek = week ?? Math.floor(firstOffset / 7);
  const weekDates = Array.from({ length: 7 }, (_, i) => dateAt(shownWeek * 7 + i));
  const shownDay = day && weekDates.some((d) => dayKey(d) === day)
    ? day
    : dayKey((week === null && dateAt(firstOffset)) || weekDates.find((d) => byDay.has(dayKey(d))) || weekDates[0]);
  const times = byDay.get(shownDay) || [];
  const moveTo = (next) => { setWeek(next); setDay(null); };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <p className="font-semibold" aria-live="polite">{format(weekDates[0], { day: 'numeric', month: 'short' })} – {format(weekDates[6], { day: 'numeric', month: 'short' })}</p>
        <div className="flex">
          <Button look="ghost" size="icon" aria-label="Previous week" disabled={shownWeek === 0} onClick={() => moveTo(shownWeek - 1)}><ChevronLeft className="size-5" aria-hidden /></Button>
          <Button look="ghost" size="icon" aria-label="Next week" disabled={shownWeek === 4} onClick={() => moveTo(shownWeek + 1)}><ChevronRight className="size-5" aria-hidden /></Button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1" role="group" aria-label="Day">
        {weekDates.map((date) => {
          const key = dayKey(date);
          const free = byDay.get(key)?.length || 0;
          return (
            <button key={key} type="button" disabled={!free} aria-pressed={shownDay === key} onClick={() => { setWeek(shownWeek); setDay(key); }}
              aria-label={`${format(date, { weekday: 'long', day: 'numeric', month: 'long' })}, ${free ? `${free} free times` : 'no free times'}`}
              className={cx('flex min-h-16 flex-col items-center justify-center rounded-xl transition-colors disabled:text-muted disabled:opacity-50',
                shownDay === key && free ? 'bg-accent text-accent-foreground' : free ? 'bg-accent-soft text-accent-soft-foreground hover:bg-accent-soft-hover' : '')}>
              <span className="text-xs">{format(date, { weekday: 'short' })}</span>
              <span className="text-lg font-bold">{date.getDate()}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 space-y-3 lg:max-h-64 lg:overflow-y-auto lg:pr-2">
        {times.length === 0 && <p className="text-muted">No free times this week. Try the next one.</p>}
        {parts.map(([label, start, end]) => {
          const inPart = times.filter((slot) => slot.getHours() >= start && slot.getHours() < end);
          if (!inPart.length) return null;
          return (
            <div key={label} role="group" aria-label={label}>
              <p className="mb-1.5 text-sm text-muted">{label}</p>
              <div className="grid grid-cols-3 gap-1.5">
                {inPart.map((slot) => {
                  const iso = slot.toISOString();
                  return (
                    <button key={iso} type="button" aria-pressed={value === iso} onClick={() => onChange(iso)}
                      className={cx('min-h-11 rounded-lg border text-sm font-semibold tabular-nums transition-colors',
                        value === iso ? 'border-accent bg-accent text-accent-foreground' : 'border-control hover:border-accent hover:bg-accent-soft hover:text-accent-soft-foreground')}>
                      {formatTime(slot, 'time')}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-sm text-muted">Times are shown in your time zone ({Intl.DateTimeFormat().resolvedOptions().timeZone.replaceAll('_', ' ')}).</p>
    </div>
  );
}
