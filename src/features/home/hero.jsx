import Link from 'next/link';
import { CalendarCheck, Search } from 'lucide-react';
import { DAYS, SUBJECTS } from '@/lib/options';
import { Avatar } from '@/ui/avatar';
import { buttonClass } from '@/ui/button';
import { LocalTime } from '@/ui/local-time';
import { Rating } from '@/ui/rating';
import { cx } from '@/lib/cx';

/** A queue of tutors, each with the next time they are really free. */
const FreeSoon = ({ tutors }) => (
  <div>
    <p className="mb-3 flex items-center gap-2 font-semibold"><CalendarCheck className="size-5 text-accent" aria-hidden />Top rated, free soon</p>
    <ol className="space-y-3">
      {tutors.map((tutor, index) => (
        <li key={tutor.id} className={cx(index === 1 && 'sm:ml-8', index === 2 && 'sm:ml-16')}>
          <Link href={`/tutors/${tutor.slug}`} className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-3 pr-5 transition-transform hover:-translate-y-0.5 hover:border-accent">
            <Avatar src={tutor.photo} name={tutor.name} size={76} className="rounded-xl" priority />
            <span className="min-w-0 flex-1">
              <span className="block font-display text-lg font-bold">{tutor.name}</span>
              <span className="block truncate font-medium text-accent">{tutor.subjects.join(' · ')}</span>
              <Rating value={tutor.ratingAvg} count={tutor.ratingCount} />
            </span>
            <span className="hidden text-right text-sm sm:block"><LocalTime value={tutor.nextSlot} className="font-semibold" /></span>
          </Link>
        </li>
      ))}
    </ol>
  </div>
);

export const Hero = ({ tutors }) => (
  <section className="page grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-20">
    <div>
      <h1 className="text-5xl font-extrabold leading-[1.04] sm:text-6xl">Find a tutor who fits your week</h1>
      <p className="mt-5 max-w-lg text-xl leading-relaxed text-muted">Compare prices and reviews, see when each tutor is really free, and book a trial lesson.</p>
      <form action="/tutors" className="mt-8 grid gap-3 rounded-2xl border border-border bg-surface p-3 sm:grid-cols-[1fr_1fr_auto]">
        <select name="subject" aria-label="Subject" className="field" defaultValue="">
          <option value="">Any subject</option>
          {SUBJECTS.map((subject) => <option key={subject}>{subject}</option>)}
        </select>
        <select name="day" aria-label="Day" className="field" defaultValue="">
          <option value="">Any day</option>
          {DAYS.map((day, index) => <option key={day} value={index + 1}>{day}</option>)}
        </select>
        <button className={buttonClass({ look: 'action' })}><Search className="size-5" aria-hidden />Find tutors</button>
      </form>
    </div>
    {tutors.length > 0 && <FreeSoon tutors={tutors} />}
  </section>
);
