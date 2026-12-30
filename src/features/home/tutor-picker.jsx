'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cx } from '@/lib/cx';
import { canStillBook } from '@/lib/options';
import { Avatar } from '@/ui/avatar';
import { formatTime, useInBrowser } from '@/ui/local-time';
import { Photo } from '@/ui/photo';
import { Rating } from '@/ui/rating';

const sameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();

/** Choose a tutor and one of their real free times. The time is kept when the profile opens. */
export function TutorPicker({ tutors }) {
  const [index, setIndex] = useState(0);
  const inBrowser = useInBrowser(); // the visitor's time zone is only known here
  const tutor = tutors[index];
  const trial = tutor.trial.enabled;
  const type = trial ? 'trial' : 'regular';
  const open = inBrowser ? tutor.slots.filter(canStillBook) : [];
  const times = open.filter((slot) => sameDay(slot, open[0]));
  const shown = [0, 1, 2, 3, 4, 5].map((i) => times[Math.floor((i * times.length) / 6)]).filter((slot, i, all) => slot && all.indexOf(slot) === i);
  const price = trial ? (tutor.trial.price === 0 ? 'Free 30-minute trial' : `30-minute trial for $${tutor.trial.price}`) : `$${tutor.hourlyRate} per lesson`;

  return (
    <div className="overflow-hidden rounded-3xl bg-surface text-foreground shadow-[0_24px_60px_-20px_rgb(22_22_58/0.45)]">
      <div className="relative">
        <Photo src={tutor.photo} name={tutor.name} width={960} height={720} priority className="aspect-square w-full sm:aspect-[3/2]" />
        <div className="absolute inset-y-0 right-0 flex flex-col justify-center gap-2.5 p-4" role="group" aria-label="Choose a tutor">
          {tutors.map(({ id, name, photo }, i) => (
            <button key={id} type="button" onClick={() => setIndex(i)} aria-pressed={i === index} aria-label={name}
              className={cx('rounded-2xl border-3 transition-transform hover:scale-105', i === index ? 'border-sun' : 'border-white')}>
              <Avatar src={photo} name={name} size={52} className="rounded-[0.8rem]" />
            </button>
          ))}
        </div>
      </div>
      <div className="p-5 sm:p-6" aria-live="polite">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
          <div>
            <h2 className="text-2xl font-bold">{tutor.name}</h2>
            <p className="font-medium text-muted">{tutor.subjects.join(' and ')}</p>
          </div>
          <Rating value={tutor.ratingAvg} count={tutor.ratingCount} className="mt-1" />
        </div>
        <p className="mt-4 min-h-6 text-sm font-semibold">{open.length > 0 && <>Free on {new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(open[0]))}</>}</p>
        <ul className="mt-2 grid min-h-24 grid-cols-3 content-start gap-2">
          {shown.map((slot) => (
            <li key={slot}>
              <Link href={`/tutors/${tutor.slug}?type=${type}&at=${encodeURIComponent(slot)}`} rel="nofollow"
                className="grid min-h-11 place-items-center rounded-xl border border-control text-sm font-bold tabular-nums transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground">
                {formatTime(slot, 'time')}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex items-center justify-between gap-4 border-t border-separator pt-4 text-sm">
          <span className="font-semibold">{price}</span>
          <Link href={`/tutors/${tutor.slug}`} className="inline-flex min-h-8 items-center gap-1.5 font-semibold text-accent hover:underline">View profile<ArrowRight className="size-4" aria-hidden /></Link>
        </p>
      </div>
    </div>
  );
}
