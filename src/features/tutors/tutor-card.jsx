import Link from 'next/link';
import { MapPin, Sparkles } from 'lucide-react';
import { cx } from '@/lib/cx';
import { MODES, plural } from '@/lib/options';
import { LinkButton } from '@/ui/button';
import { Badge, Card } from '@/ui/misc';
import { Photo } from '@/ui/photo';
import { Rating } from '@/ui/rating';
import { NextTime } from './next-time';
import { SaveButton } from './save-button';

export const TopRated = () => <Badge tone="warning"><Sparkles className="size-3.5" aria-hidden />Top rated</Badge>;

/** Wide card used in search results. */
export function TutorCard({ tutor }) {
  const href = `/tutors/${tutor.slug}`;
  return (
    <Card as="article" className="relative grid grid-cols-[auto_1fr] gap-x-4 gap-y-4 p-4 transition-colors hover:border-accent sm:gap-x-6 sm:p-5 lg:grid-cols-[auto_1fr_12rem]">
      <Photo src={tutor.photo} name={tutor.name} width={400} height={400} className="size-28 rounded-xl sm:size-44" />
      <div className="min-w-0 pr-9 lg:pr-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h2 className="text-2xl font-bold"><Link href={href} className="after:absolute after:inset-0 after:rounded-2xl">{tutor.name}</Link></h2>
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

/** Photo-first card used on the home page. */
export function TutorTile({ tutor, className }) {
  return (
    <article className={cx('group relative flex min-w-0 flex-col', className)}>
      <div className="relative overflow-hidden rounded-2xl">
        <Photo src={tutor.photo} name={tutor.name} width={560} height={560} className="aspect-square w-full transition-transform duration-300 group-hover:scale-[1.03]" />
        {tutor.trial.enabled && tutor.trial.price === 0 && <span className="absolute left-3 top-3 rounded-lg bg-sun px-2.5 py-1 text-sm font-bold text-sun-ink">Free trial</span>}
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="text-xl font-bold"><Link href={`/tutors/${tutor.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">{tutor.name}</Link></h3>
        <p className="whitespace-nowrap"><span className="font-bold">${tutor.hourlyRate}</span><span className="text-sm text-muted">/h</span></p>
      </div>
      <Rating value={tutor.ratingAvg} count={tutor.ratingCount} />
      <p className="mt-2 leading-snug text-muted">{tutor.headline}</p>
      <div className="mt-3"><NextTime tutor={tutor} /></div>
    </article>
  );
}
