import Link from 'next/link';
import { Search } from 'lucide-react';
import { DAYS, SUBJECTS } from '@/lib/options';
import { buttonClass } from '@/ui/button';
import { TutorPicker } from './tutor-picker';

export const Hero = ({ tutors, popular }) => (
  <section className="bg-sun text-sun-ink">
    <div className="page grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-20">
      <div className={tutors.length ? undefined : 'max-w-3xl'}>
        <h1 className="text-6xl font-extrabold leading-[0.95] sm:text-7xl xl:text-[5.25rem]">Pick a tutor. Pick a time.</h1>
        <p className="mt-6 max-w-lg text-xl font-medium leading-relaxed">Compare prices and reviews, see when each tutor is really free, and start with a short trial lesson.</p>
        <form action="/tutors" className="mt-8 grid gap-2.5 rounded-2xl bg-surface p-2.5 text-foreground sm:grid-cols-[1fr_1fr_auto]">
          <select name="subject" aria-label="Subject" className="field min-h-13" defaultValue="">
            <option value="">Any subject</option>
            {SUBJECTS.map((subject) => <option key={subject}>{subject}</option>)}
          </select>
          <select name="day" aria-label="Day" className="field min-h-13" defaultValue="">
            <option value="">Any day</option>
            {DAYS.map((day, index) => <option key={day} value={index + 1}>{day}</option>)}
          </select>
          <button className={buttonClass({ look: 'action', className: 'min-h-13 px-6' })}><Search className="size-5" aria-hidden />Find tutors</button>
        </form>
        {popular.length > 0 && (
          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-medium">
            Popular:
            {popular.map((name) => <Link key={name} href={`/tutors?subject=${encodeURIComponent(name)}`} className="py-1 font-bold underline decoration-2 underline-offset-4 hover:no-underline">{name}</Link>)}
          </p>
        )}
      </div>
      {tutors.length > 0 && <TutorPicker tutors={tutors} />}
    </div>
  </section>
);
