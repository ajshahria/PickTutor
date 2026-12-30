import { Check, Search, Star, Video } from 'lucide-react';
import { cx } from '@/lib/cx';
import { Avatar } from '@/ui/avatar';

/* Small pictures of the product. They repeat what the text next to them says, so screen readers skip them. */

export const CompareArt = ({ tutors }) => (
  <div className="w-full max-w-72 space-y-2.5" aria-hidden>
    <div className="flex items-center gap-2 rounded-xl bg-surface px-3.5 py-3 text-sm font-semibold shadow-sm"><Search className="size-4 text-accent" />{tutors[0].subjects[0]}</div>
    {tutors.slice(0, 2).map((tutor, index) => (
      <div key={tutor.id} className={cx('flex items-center gap-3 rounded-xl bg-surface p-2.5 shadow-sm', index === 1 && 'opacity-60')}>
        <Avatar src={tutor.photo} name={tutor.name} size={44} className="rounded-lg" />
        <span className="min-w-0 flex-1 truncate text-sm font-bold">{tutor.name}</span>
        <span className="flex items-center gap-1 text-sm font-bold"><Star className="size-3.5 fill-star text-star" />{tutor.ratingAvg.toFixed(1)}</span>
      </div>
    ))}
  </div>
);

const times = ['9:00 am', '10:30 am', '2:00 pm', '4:30 pm', '6:00 pm', '7:30 pm'];

export const TimesArt = () => (
  <div className="w-full max-w-72 rounded-2xl bg-surface p-4 text-foreground shadow-sm" aria-hidden>
    <p className="mb-3 text-sm font-bold">Thursday</p>
    <div className="grid grid-cols-3 gap-2">
      {times.map((time) => (
        <span key={time} className={cx('rounded-lg py-2.5 text-center text-xs font-bold', time === '4:30 pm' ? 'bg-accent text-accent-foreground' : 'border border-border')}>{time}</span>
      ))}
    </div>
  </div>
);

export const MeetArt = ({ tutor }) => (
  <div className="w-full max-w-72 rounded-2xl bg-surface p-4 shadow-sm" aria-hidden>
    <p className="mb-3 inline-flex items-center gap-1.5 rounded-md bg-accent-soft px-2 py-1 text-xs font-bold text-accent-soft-foreground"><Check className="size-3.5" />Lesson confirmed</p>
    <div className="flex items-center gap-3">
      <Avatar src={tutor.photo} name={tutor.name} size={48} className="rounded-lg" />
      <p className="text-sm"><span className="block font-bold">{tutor.name}</span><span className="text-muted">Thursday, 4:30 pm</span></p>
    </div>
    <p className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-action py-2.5 text-sm font-bold text-action-foreground"><Video className="size-4" />Join the lesson</p>
  </div>
);
