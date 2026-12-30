import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CompareArt, MeetArt, TimesArt } from '@/features/home/art';
import { Faq, questions } from '@/features/home/faq';
import { Hero } from '@/features/home/hero';
import { TutorTile } from '@/features/tutors/tutor-card';
import { publicApi } from '@/lib/api-server';
import { plural } from '@/lib/options';
import { LinkButton } from '@/ui/button';

const DAY = 24 * 60 * 60 * 1000;
// These numbers may be a minute old, which keeps the page fast.
const options = { next: { revalidate: 60 } };

/** The best rated tutors with free times in the next two weeks, for the picker at the top. */
async function withFreeTimes(tutors) {
  const from = new Date();
  const range = `from=${from.toISOString()}&to=${new Date(from.getTime() + 14 * DAY).toISOString()}`;
  const found = await Promise.all(tutors.filter((tutor) => tutor.nextSlot).slice(0, 6).map(async (tutor) => {
    const { slots } = await publicApi(`/tutors/${tutor.slug}/slots?type=${tutor.trial.enabled ? 'trial' : 'regular'}&${range}`, options);
    return { ...tutor, slots };
  }));
  return found.filter(({ slots }) => slots.length).slice(0, 4);
}

export default async function HomePage() {
  const [{ tutors }, stats] = await Promise.all([publicApi('/tutors', options), publicApi('/stats', options)]);
  const picks = await withFreeTimes(tutors);

  const steps = tutors.length > 1 && [
    ['Compare tutors', 'Filter by subject, price and the days you have free. Reviews only come from students who took a lesson.', <CompareArt key="art" tutors={tutors} />],
    ['Pick a time', 'Choose a free time straight from the tutor’s calendar. It is always shown in your own time zone.', <TimesArt key="art" />],
    ['Meet your tutor', 'The tutor accepts and shares a link or address. Start with a short trial, then decide.', <MeetArt key="art" tutor={tutors[0]} />],
  ];

  return (
    <>
      <Hero tutors={picks} popular={stats.subjects.slice(0, 3).map(({ name }) => name)} />

      {stats.subjects.length > 0 && (
        <section className="page py-16 sm:py-24">
          <h2 className="text-xl font-bold text-muted">What do you want to learn?</h2>
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3 sm:gap-x-11 sm:gap-y-5">
            {stats.subjects.map(({ name, tutors: count }) => (
              <li key={name}>
                <Link href={`/tutors?subject=${encodeURIComponent(name)}`} aria-label={`${name}, ${plural(count, 'tutor')}`} className="inline-flex items-start font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
                  <span className="marker">{name}</span>
                  <span className="ml-1.5 mt-1 text-base font-bold text-muted sm:text-lg" aria-hidden>{count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tutors.length > 0 && (
        <section className="page pb-16 sm:pb-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-4xl font-extrabold sm:text-5xl">Tutors students rate highest</h2>
              {stats.rating && <p className="mt-2 text-lg text-muted">{stats.rating} out of 5 on average, from {plural(stats.reviews, 'review')}.</p>}
            </div>
            <LinkButton look="outline" href="/tutors">See all {stats.tutors} tutors<ArrowRight className="size-4" aria-hidden /></LinkButton>
          </div>
          <div className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">{tutors.slice(0, 8).map((tutor, index) => <TutorTile key={tutor.id} tutor={tutor} className={index > 3 && 'max-sm:hidden'} />)}</div>
        </section>
      )}

      {steps && (
        <section className="bg-surface-secondary py-16 sm:py-24">
          <div className="page">
            <h2 className="max-w-xl text-4xl font-extrabold sm:text-5xl">From search to first lesson</h2>
            <ol className="mt-12 grid gap-12 md:grid-cols-3 md:gap-8">
              {steps.map(([title, text, art], index) => (
                <li key={title}>
                  <div className={`grid h-64 place-items-center rounded-3xl p-5 ${['bg-accent-soft', 'bg-sun', 'bg-accent-soft'][index]}`}>{art}</div>
                  <h3 className="mt-6 text-2xl font-bold">{index + 1}. {title}</h3>
                  <p className="mt-2 text-lg text-muted">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="page grid gap-8 py-16 sm:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <h2 className="text-4xl font-extrabold sm:text-5xl">Good to know</h2>
          <Link href="/faq" className="mt-4 inline-block font-semibold text-accent underline underline-offset-4">Read all questions</Link>
        </div>
        <Faq items={questions.slice(0, 4)} />
      </section>

      <section className="bg-sun text-sun-ink">
        <div className="page flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-extrabold sm:text-6xl">Teach what you know</h2>
            <p className="mt-4 text-xl font-medium">Set your own price and weekly hours, and accept only the requests that suit you. Students pay you directly.</p>
          </div>
          <LinkButton href="/dashboard/tutor-profile" size="lg" className="bg-sun-ink !text-white hover:!bg-[#30305f]">Become a tutor</LinkButton>
        </div>
      </section>
    </>
  );
}
