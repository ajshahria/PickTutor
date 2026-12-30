'use client';
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { LoaderCircle, Search, SlidersHorizontal, X } from 'lucide-react';
import { DAYS, LEVELS, SORTS, SUBJECTS, TIMES } from '@/lib/options';
import { Button } from '@/ui/button';
import { SidePanel } from '@/ui/dialog';
import { Field } from '@/ui/form';
import { PageBand } from '@/ui/misc';
import { toQuery } from './search-params';

const PRICES = [10, 15, 20, 25, 30];
const labels = {
  q: (v) => `“${v}”`, subject: (v) => v, level: (v) => v, mode: (v) => (v === 'online' ? 'Online' : 'In person'), city: (v) => `In ${v}`,
  maxPrice: (v) => `Up to $${v}`, day: (v) => DAYS[v - 1], time: (v) => TIMES[v].split(' ')[0], trial: () => 'Offers a trial',
};

export function Filters({ filters, title, count }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);

  const apply = (changes) => startTransition(() => router.push(`/tutors${toQuery({ ...filters, ...changes, page: '' })}`, { scroll: false }));
  const submitText = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    apply(Object.fromEntries([...data].map(([key, value]) => [key, value.trim()])));
  };

  const select = (key, label, any, options, className) => (
    <Field label={label} className={className}>
      {(props) => (
        <select {...props} value={filters[key] || ''} onChange={(event) => apply({ [key]: event.target.value })}>
          <option value="">{any}</option>
          {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
        </select>
      )}
    </Field>
  );
  const same = (list) => list.map((item) => [item, item]);

  const subject = (className) => select('subject', 'Subject', 'Any subject', same(SUBJECTS), className);
  const price = (className) => select('maxPrice', 'Price per hour', 'Any price', PRICES.map((p) => [String(p), `Up to $${p}`]), className);
  const day = (className) => select('day', 'Day', 'Any day', DAYS.map((name, i) => [String(i + 1), name]), className);
  const time = (className) => select('time', 'Time', 'Any time', Object.entries(TIMES), className);
  const mode = (className) => select('mode', 'Where', 'Online or in person', [['online', 'Online'], ['in-person', 'In person']], className);
  const level = (className) => select('level', 'Level', 'Any level', same(LEVELS), className);

  const active = Object.keys(labels).filter((key) => filters[key]);

  return (
    <div>
      <PageBand title={title}>
        <div className="mt-7 flex gap-2 rounded-2xl bg-surface p-2.5 text-foreground">
          <form role="search" onSubmit={submitText} className="flex flex-1 gap-2">
            <input key={filters.q || ''} name="q" defaultValue={filters.q} maxLength={60} aria-label="Search by name, subject or topic" placeholder="Name, subject or topic" className="field" />
            <Button type="submit" look="action" size="icon" aria-label="Search"><Search className="size-5" aria-hidden /></Button>
          </form>
          <Button look="outline" className="px-3.5" onClick={() => setOpen(true)}>
            <SlidersHorizontal className="size-5" aria-hidden /><span className="sr-only sm:not-sr-only">{'All filters'}</span>
          </Button>
        </div>
      </PageBand>

      <div className="page">
        <div className="mt-7 hidden grid-cols-5 gap-3 lg:grid">{subject()}{price()}{day()}{time()}{mode()}</div>

        <div className="mt-4 flex min-h-10 flex-wrap items-center gap-2">
          <p className="mr-2 font-medium" role="status">{count}</p>
          {active.map((key) => (
            <button key={key} type="button" onClick={() => apply({ [key]: '' })} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-accent-soft px-3 text-sm font-medium text-accent-soft-foreground hover:bg-accent-soft-hover">
              {labels[key](filters[key])}<X className="size-4" aria-hidden /><span className="sr-only">Remove filter</span>
            </button>
          ))}
          {active.length > 1 && <Button look="ghost" size="sm" onClick={() => apply(Object.fromEntries(active.map((key) => [key, ''])))}>Clear all</Button>}
          {pending && <LoaderCircle className="size-5 animate-spin text-accent" aria-label="Updating results" />}
          <label className="ml-auto flex items-center gap-2 text-sm font-medium">
            Sort
            <select className="field !min-h-10 w-auto text-sm" value={filters.sort || 'top'} onChange={(event) => apply({ sort: event.target.value === 'top' ? '' : event.target.value })}>
              {Object.entries(SORTS).map(([value, text]) => <option key={value} value={value}>{text}</option>)}
            </select>
          </label>
        </div>
      </div>

      <SidePanel open={open} onClose={() => setOpen(false)} title="Filters">
        <div className="flex flex-col gap-4 px-0.5 pb-2">
          {subject()}{price()}{day()}{time()}
          <p className="-mt-2 text-sm text-muted">Days and times are in the tutor’s time zone.</p>
          {mode()}{level()}
          <form onSubmit={submitText} className="flex items-end gap-2">
            <Field label="City" className="flex-1">{(props) => <input {...props} key={filters.city || ''} name="city" defaultValue={filters.city} maxLength={60} placeholder="For example Sylhet" />}</Field>
            <Button type="submit" look="outline">Set</Button>
          </form>
          <label className="flex min-h-11 items-center gap-3 font-medium">
            <input type="checkbox" className="size-5 accent-(--accent)" checked={filters.trial === '1'} onChange={(event) => apply({ trial: event.target.checked ? '1' : '' })} />
            Offers a trial lesson
          </label>
          <Button onClick={() => setOpen(false)}>Show results</Button>
        </div>
      </SidePanel>
    </div>
  );
}
