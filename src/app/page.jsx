import Link from 'next/link';
import { Atom, BookOpen, Calculator, ChartNoAxesColumn, Code, Dna, FlaskConical, Languages, Monitor, Music, Palette, PenLine } from 'lucide-react';
import { Faq, questions } from '@/features/home/faq';
import { Hero } from '@/features/home/hero';
import { TutorTile } from '@/features/tutors/tutor-card';
import { publicApi } from '@/lib/api-server';
import { plural } from '@/lib/options';
import { LinkButton } from '@/ui/button';

const icons = { Mathematics: Calculator, Physics: Atom, Chemistry: FlaskConical, Biology: Dna, English: BookOpen, ICT: Monitor, Programming: Code, Accounting: PenLine, Economics: ChartNoAxesColumn, Bangla: Languages, Art: Palette, Music };

const steps = [
  ['Compare', 'Filter by subject, price and the days you have free. Read reviews from students who took a lesson.'],
  ['Choose a time', 'Pick a free time from the tutor’s calendar. It is shown in your own time zone.'],
  ['Meet', 'The tutor accepts and shares a link or address. Start with a short trial, then decide.'],
];

export default async function HomePage() {
  // These numbers may be a minute old, which keeps the page fast.
  const options = { next: { revalidate: 60 } };
  const [{ tutors }, stats] = await Promise.all([publicApi('/tutors', options), publicApi('/stats', options)]);
  const soonest = tutors.filter((t) => t.nextSlot).sort((a, b) => a.nextSlot.localeCompare(b.nextSlot)).slice(0, 3);

  return (
    <>
      <Hero tutors={soonest} />

      {stats.subjects.length > 0 && (
        <section className="border-y border-border bg-surface-secondary py-14">
          <div className="page">
            <h2 className="text-3xl font-bold">What do you want to learn?</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {stats.subjects.map(({ name, tutors: count, fromPrice }) => {
                const Icon = icons[name] || BookOpen;
                return (
                  <li key={name}>
                    <Link href={`/tutors?subject=${encodeURIComponent(name)}`} className="flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent">
                      <Icon className="size-7 shrink-0 text-accent" strokeWidth={1.7} aria-hidden />
                      <span><span className="block text-lg font-semibold leading-tight">{name}</span><span className="text-sm text-muted">{plural(count, 'tutor')} from ${fromPrice}</span></span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {tutors.length > 0 && (
        <section className="page py-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold">Students rate these tutors highest</h2>
              {stats.rating && <p className="mt-1 text-muted">Average of {stats.rating} out of 5 from {plural(stats.reviews, 'review')} after {plural(stats.lessons, 'lesson')}.</p>}
            </div>
            <LinkButton look="outline" href="/tutors">See all {stats.tutors} tutors</LinkButton>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{tutors.slice(0, 6).map((tutor) => <TutorTile key={tutor.id} tutor={tutor} />)}</div>
        </section>
      )}

      <section className="page py-6">
        <h2 className="text-3xl font-bold">From search to first lesson</h2>
        <ol className="mt-8 grid gap-8 sm:grid-cols-3">
          {steps.map(([title, text], index) => (
            <li key={title} className="border-t-4 border-accent pt-5">
              <span className="font-display text-xl font-bold">{index + 1}. {title}</span>
              <p className="mt-2 text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="page py-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-accent px-7 py-10 text-accent-foreground sm:px-12 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold">Good at something? Teach it.</h2>
            <p className="mt-2 text-lg opacity-90">Set your own price and weekly hours. You decide which requests to accept.</p>
          </div>
          <LinkButton href="/dashboard/tutor-profile" size="lg" className="bg-surface !text-foreground hover:bg-surface-secondary">Become a tutor</LinkButton>
        </div>
      </section>

      <section className="page grid gap-6 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="text-3xl font-bold">Common questions</h2>
          <Link href="/faq" className="mt-3 inline-block font-semibold text-accent underline underline-offset-4">Read all questions</Link>
        </div>
        <Faq items={questions.slice(0, 4)} />
      </section>
    </>
  );
}
