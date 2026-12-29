import Link from 'next/link';
import { CalendarClock, MapPin, Sparkles } from 'lucide-react';
import { MODES, money, plural } from '@/lib/options';
import { Avatar } from '@/ui/avatar';
import { LinkButton } from '@/ui/button';
import { LocalTime } from '@/ui/local-time';
import { Badge, Card } from '@/ui/misc';
import { Rating } from '@/ui/rating';
import { SaveButton } from './save-button';

const NextTime = ({ tutor }) => (
  <p className="flex items-center gap-2 text-sm">
    <CalendarClock className="size-4 shrink-0 text-accent" aria-hidden />
    {tutor.nextSlot ? <span>Next free: <LocalTime value={tutor.nextSlot} className="font-semibold" /></span> : <span className="text-muted">Fully booked this month</span>}
  </p>
);

export const TopRated = () => <Badge tone="warning"><Sparkles className="size-3.5" aria-hidden />Top rated</Badge>;

/** Wide card used in search results. */
export function TutorCard({ tutor }) {
  const href = `/tutors/${tutor.slug}`;
  return (
    <Card as="article" className="relative grid grid-cols-[auto_1fr] gap-x-4 gap-y-4 p-4 transition-colors hover:border-accent sm:gap-x-6 sm:p-5 lg:grid-cols-[auto_1fr_12rem]">
      <Avatar src={tutor.photo} name={tutor.name} size={96} className="rounded-xl sm:!size-32" />
      <div className="min-w-0 pr-9 lg:pr-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h2 className="text-xl font-bold"><Link href={href} className="after:absolute after:inset-0 after:rounded-2xl">{tutor.name}</Link></h2>
          {tutor.topRated && <TopRated />}
        </div>
        <p className="mt-0.5 font-medium text-accent">{tutor.subjects.join(' · ')}</p>
        <p className="mt-2 hidden text-lg font-semibold leading-snug sm:block">{tutor.headline}</p>
        <p className="mt-1 hidden text-muted sm:line-clamp-2">{tutor.bio}</p>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-muted"><MapPin className="size-4 shrink-0" aria-hidden />{MODES[tutor.mode]} · {tutor.city}</p>
      </div>
      <p className="col-span-2 font-semibold leading-snug sm:hidden">{tutor.headline}</p>
      <div className="col-span-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-separator pt-4 lg:col-span-1 lg:flex-col lg:items-stretch lg:justify-start lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
        <p><span className="font-display text-2xl font-bold">${tutor.hourlyRate}</span> <span className="text-muted">/ hour</span></p>
        <div>
          <Rating value={tutor.ratingAvg} count={tutor.ratingCount} />
          <p className="text-sm text-muted">{plural(tutor.lessonCount, 'lesson')} taught</p>
        </div>
        <NextTime tutor={tutor} />
        <LinkButton href={href} size="sm" className="relative w-full lg:mt-auto">
          {tutor.trial.enabled ? (tutor.trial.price === 0 ? 'Book free trial' : `Trial for $${tutor.trial.price}`) : 'See free times'}
        </LinkButton>
      </div>
      <div className="absolute right-2 top-2 lg:right-3 lg:top-3"><SaveButton tutor={tutor} /></div>
    </Card>
  );
}

/** Small upright card used on the home page. */
export function TutorTile({ tutor }) {
  return (
    <Card as="article" className="relative flex min-w-0 flex-col p-5 transition-colors hover:border-accent">
      <div className="flex items-center gap-4">
        <Avatar src={tutor.photo} name={tutor.name} size={72} className="rounded-xl" />
        <div className="min-w-0">
          <h3 className="text-lg font-bold"><Link href={`/tutors/${tutor.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">{tutor.name}</Link></h3>
          <p className="truncate font-medium text-accent">{tutor.subjects.join(' · ')}</p>
          <Rating value={tutor.ratingAvg} count={tutor.ratingCount} />
        </div>
      </div>
      <p className="mb-5 mt-4 text-lg font-semibold leading-snug">{tutor.headline}</p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-separator pt-4">
        <NextTime tutor={tutor} />
        <p><span className="font-bold">${tutor.hourlyRate}</span><span className="text-muted">/h</span></p>
      </div>
      {tutor.trial.enabled && tutor.trial.price === 0 && <span className="sr-only">Trial lesson: {money(0)}</span>}
    </Card>
  );
}
