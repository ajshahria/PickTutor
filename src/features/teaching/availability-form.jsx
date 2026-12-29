'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, X } from 'lucide-react';
import { toast } from 'react-toastify';
import { api } from '@/lib/api-client';
import { DAYS } from '@/lib/options';
import { Button } from '@/ui/button';
import { Field, FormError } from '@/ui/form';
import { useInBrowser } from '@/ui/local-time';
import { Card } from '@/ui/misc';

const HOURS = Array.from({ length: 49 }, (_, i) => `${String(Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`);
const label = (time) => {
  const [hour, minute] = time.split(':').map(Number);
  if (hour === 24) return 'Midnight';
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'am' : 'pm'}`;
};
const later = (time, steps) => HOURS[Math.min(HOURS.indexOf(time) + steps, HOURS.length - 1)];
const prettyDate = (iso) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso));

const TimeSelect = ({ name, value, options, onChange }) => (
  <select className="field !w-auto !pl-2.5 !pr-7 sm:!pr-9" aria-label={name} value={value} onChange={(event) => onChange(event.target.value)}>
    {options.map((time) => <option key={time} value={time}>{label(time)}</option>)}
  </select>
);

/** Finds the first pair of overlapping times on the same day. */
function overlap(weekly) {
  const sorted = [...weekly].sort((a, b) => a.day - b.day || a.start.localeCompare(b.start));
  const index = sorted.findIndex((w, i) => i > 0 && sorted[i - 1].day === w.day && sorted[i - 1].end > w.start);
  return index < 0 ? null : DAYS[sorted[index].day - 1];
}

function Editor({ tutor, isNew, onSaved }) {
  const router = useRouter();
  const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const [timezone, setTimezone] = useState(tutor.weekly.length ? tutor.timezone : localZone);
  const [weekly, setWeekly] = useState(() => tutor.weekly.map((w, i) => ({ ...w, key: i })));
  const [nextKey, setNextKey] = useState(tutor.weekly.length);
  const [daysOff, setDaysOff] = useState(tutor.daysOff);
  const [newDay, setNewDay] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const zones = [...new Set([timezone, localZone, ...Intl.supportedValuesOf('timeZone')])];
  const today = new Date().toISOString().slice(0, 10);

  const change = (key, changes) => setWeekly(weekly.map((w) => (w.key === key ? { ...w, ...changes } : w)));
  const add = (day) => {
    const last = weekly.filter((w) => w.day === day).map((w) => w.end).sort().at(-1);
    const start = last && last < '23:00' ? later(last, 2) : '09:00';
    setWeekly([...weekly, { day, start, end: later(start, 6), key: nextKey }]);
    setNextKey(nextKey + 1);
  };

  const save = async (event) => {
    event.preventDefault();
    const clash = overlap(weekly);
    if (clash) return setError(`Two times on ${clash} overlap. Please adjust them.`);
    if (isNew && !weekly.length) return setError('Add at least one time, so students can book you.');
    setError('');
    setBusy(true);
    try {
      await api.put('/me/tutor/availability', { timezone, weekly: weekly.map(({ day, start, end }) => ({ day, start, end })), daysOff });
      toast.success('Your hours are saved.');
      if (onSaved) onSaved();
      else router.refresh();
    } catch (failure) {
      setError(failure.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={save} className="flex flex-col gap-8">
      <Field label="Your time zone" hint="Students see your hours converted to their own.">
        {(props) => (
          <select {...props} value={timezone} onChange={(event) => setTimezone(event.target.value)}>
            {zones.map((zone) => <option key={zone} value={zone}>{zone.replaceAll('_', ' ')}</option>)}
          </select>
        )}
      </Field>

      <Card className="divide-y divide-separator">
        {DAYS.map((name, index) => {
          const windows = weekly.filter((w) => w.day === index + 1);
          return (
            <div key={name} className="grid gap-3 p-4 sm:grid-cols-[7.5rem_1fr]" role="group" aria-label={name}>
              <p className="flex min-h-11 items-center font-semibold">{name}</p>
              <div className="flex flex-col items-start gap-2">
                {windows.map((w) => (
                  <div key={w.key} className="flex items-center gap-1.5 sm:gap-2">
                    <TimeSelect name={`${name} from`} value={w.start} options={HOURS.slice(0, -1)} onChange={(start) => change(w.key, { start, end: w.end > start ? w.end : later(start, 2) })} />
                    <span>to</span>
                    <TimeSelect name={`${name} to`} value={w.end} options={HOURS.filter((time) => time > w.start)} onChange={(end) => change(w.key, { end })} />
                    <Button look="ghost" size="icon" aria-label={`Remove ${name} ${label(w.start)} to ${label(w.end)}`} onClick={() => setWeekly(weekly.filter((x) => x.key !== w.key))}><X className="size-5" aria-hidden /></Button>
                  </div>
                ))}
                <Button look="ghost" size="sm" className="text-accent" onClick={() => add(index + 1)}><Plus className="size-4" aria-hidden />Add time<span className="sr-only"> on {name}</span></Button>
              </div>
            </div>
          );
        })}
      </Card>

      <div>
        <h2 className="text-xl font-bold">Days off</h2>
        <p className="mb-3 text-muted">Nobody can book you on these dates. Lessons already booked stay as they are.</p>
        <div className="flex max-w-sm items-end gap-2">
          <Field label="Date" className="flex-1">{(props) => <input {...props} type="date" min={today} value={newDay} onChange={(event) => setNewDay(event.target.value)} />}</Field>
          <Button look="outline" disabled={!newDay} onClick={() => { setDaysOff([...new Set([...daysOff, newDay])].sort()); setNewDay(''); }}>Add</Button>
        </div>
        <ul className="mt-3 flex flex-wrap gap-2">
          {daysOff.map((date) => (
            <li key={date}>
              <button type="button" onClick={() => setDaysOff(daysOff.filter((d) => d !== date))} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-surface-secondary px-3 text-sm font-medium">
                {prettyDate(date)}<X className="size-4" aria-hidden /><span className="sr-only">Remove</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <FormError>{error}</FormError>
      <div><Button type="submit" busy={busy}>{isNew ? 'Finish' : 'Save hours'}</Button></div>
    </form>
  );
}

/** Needs the visitor's own time zone, so it renders only in the browser. */
export const AvailabilityForm = (props) => (useInBrowser() ? <Editor {...props} /> : <div className="h-96" />);
