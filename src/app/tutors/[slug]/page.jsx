import { cache } from 'react';
import Link from 'next/link';
import { ArrowLeft, BadgeCheck, GraduationCap, Languages, MapPin } from 'lucide-react';
import { BookingPanel } from '@/features/booking/booking-panel';
import { Reviews } from '@/features/tutors/reviews';
import { SaveButton } from '@/features/tutors/save-button';
import { TopRated } from '@/features/tutors/tutor-card';
import { publicApi } from '@/lib/api-server';
import { MODES, plural } from '@/lib/options';
import { Badge, Card } from '@/ui/misc';
import { Photo } from '@/ui/photo';
import { Rating } from '@/ui/rating';

const getTutor = cache(async (slug) => (await publicApi(`/tutors/${encodeURIComponent(slug)}`)).tutor);

export async function generateMetadata({ params }) {
  const tutor = await getTutor((await params).slug);
  return { title: `${tutor.name}, ${tutor.subjects.join(' and ')} tutor`, description: tutor.headline };
}

const videoId = (url) => /(?:v=|youtu\.be\/)([\w-]{11})/.exec(url || '')?.[1];

const Section = ({ title, id, children }) => (
  <section id={id} className="border-t border-separator pt-8">
    <h2 className="mb-4 text-2xl font-bold">{title}</h2>
    {children}
  </section>
);

export default async function TutorPage({ params, searchParams }) {
  const { slug } = await params;
  const { type, at } = await searchParams;
  const [tutor, reviews] = await Promise.all([getTutor(slug), publicApi(`/tutors/${encodeURIComponent(slug)}/reviews`)]);
  const video = videoId(tutor.videoUrl);
  const time = typeof at === 'string' && !Number.isNaN(Date.parse(at)) ? new Date(at).toISOString() : null;

  return (
    <div className="page pb-24 pt-6 lg:pb-20">
      <Link href="/tutors" className="inline-flex min-h-11 items-center gap-2 font-medium text-muted hover:text-foreground"><ArrowLeft className="size-4" aria-hidden />All tutors</Link>

      <div className="mt-2 grid gap-10 lg:grid-cols-[1fr_23.5rem]">
        <div className="min-w-0 space-y-10">
          <header className="flex flex-col gap-5 sm:flex-row sm:gap-7">
            <Photo src={tutor.photo} name={tutor.name} width={520} height={520} priority className="size-36 shrink-0 rounded-3xl sm:size-56" />
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h1 className="text-4xl font-extrabold sm:text-5xl">{tutor.name}</h1>
                {tutor.topRated && <TopRated />}
              </div>
              <p className="mt-1 text-xl font-medium leading-snug">{tutor.headline}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
                <Rating value={tutor.ratingAvg} count={tutor.ratingCount} />
                <span className="text-muted">{plural(tutor.lessonCount, 'lesson')} taught</span>
                <span className="inline-flex items-center gap-1.5 text-muted"><BadgeCheck className="size-4 text-accent" aria-hidden />Profile approved</span>
              </div>
              <div className="-ml-2.5 mt-1"><SaveButton tutor={tutor} withLabel /></div>
            </div>
          </header>

          <Section title={`About ${tutor.name.split(' ')[0]}`}>
            <p className="max-w-prose whitespace-pre-line text-lg leading-relaxed">{tutor.bio}</p>
            {video && (
              <iframe className="mt-6 aspect-video w-full rounded-2xl" src={`https://www.youtube-nocookie.com/embed/${video}`} title={`Introduction video by ${tutor.name}`} loading="lazy" allowFullScreen />
            )}
          </Section>

          <Section title="Teaching">
            <div className="flex flex-wrap gap-2">{tutor.subjects.map((subject) => <Badge key={subject} tone="accent" className="px-3 py-1 text-base">{subject}</Badge>)}</div>
            <ul className="mt-5 space-y-3">
              <li className="flex gap-3"><GraduationCap className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden /><span><span className="sr-only">Levels: </span>{tutor.levels.join(', ')}</span></li>
              <li className="flex gap-3"><Languages className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden /><span><span className="sr-only">Languages: </span>{tutor.languages.join(', ')}</span></li>
              <li className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden /><span>{MODES[tutor.mode]}, based in {tutor.city}</span></li>
            </ul>
          </Section>

          <Section title="Reviews" id="reviews"><Reviews tutor={tutor} initial={reviews} /></Section>
        </div>

        <aside id="book" className="lg:sticky lg:top-24 lg:self-start">
          <Card className="p-5">
            <h2 className="mb-4 text-xl font-bold">Choose a time</h2>
            <BookingPanel tutor={tutor} initialType={type} initialTime={time} />
          </Card>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-border bg-surface px-5 py-3 lg:hidden">
        <p><span className="font-display text-xl font-bold">${tutor.hourlyRate}</span> <span className="text-muted">/ hour</span></p>
        <a href="#book" className="inline-flex min-h-11 items-center rounded-xl bg-accent px-6 font-semibold text-accent-foreground">See free times</a>
      </div>
    </div>
  );
}
