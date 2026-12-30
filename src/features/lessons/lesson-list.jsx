import Link from 'next/link';
import { MapPin, Phone, Video } from 'lucide-react';
import { money } from '@/lib/options';
import { Avatar } from '@/ui/avatar';
import { LocalTime } from '@/ui/local-time';
import { Badge, Card } from '@/ui/misc';
import { LessonActions } from './lesson-actions';

const statuses = {
  pending: ['Waiting for tutor', 'warning'],
  confirmed: ['Confirmed', 'accent'],
  completed: ['Completed', 'neutral'],
  declined: ['Declined', 'danger'],
  cancelled: ['Cancelled', 'danger'],
  expired: ['No answer in time', 'neutral'],
};

const isLink = (text) => /^https:\/\/\S+$/.test(text);

function LessonCard({ lesson, role }) {
  const [label, tone] = statuses[lesson.status];
  const person = role === 'student' ? lesson.tutor : lesson.student;
  const upcoming = lesson.status === 'confirmed';
  return (
    <Card as="li" className="p-4 sm:p-5">
      <div className="flex gap-4">
        <Avatar src={role === 'student' ? person.photo : null} name={person.name} size={56} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <LocalTime value={lesson.startAt} className="text-lg font-bold" />
            <Badge tone={tone}>{role === 'tutor' && lesson.status === 'pending' ? 'Needs your answer' : label}</Badge>
          </div>
          <p className="mt-0.5">
            {lesson.type === 'trial' ? 'Trial lesson, 30 min' : 'Lesson, 60 min'} with{' '}
            {role === 'student' ? <Link href={`/tutors/${person.slug}`} className="font-semibold underline underline-offset-4">{person.name}</Link> : <span className="font-semibold">{person.name}</span>}
            <span className="text-muted"> · {money(lesson.price)}</span>
          </p>
          {lesson.note && <p className="mt-2 break-words text-muted">“{lesson.note}”</p>}
          {lesson.reason && <p className="mt-2 break-words"><span className="font-semibold">Reason:</span> {lesson.reason}</p>}
          {upcoming && lesson.meetingInfo && (
            <p className="mt-2 flex items-start gap-2 break-all">
              {isLink(lesson.meetingInfo)
                ? <><Video className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden /><a href={lesson.meetingInfo} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline underline-offset-4">Join the lesson</a></>
                : <><MapPin className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />{lesson.meetingInfo}</>}
            </p>
          )}
          {upcoming && lesson.phone && (
            <p className="mt-2 flex items-center gap-2"><Phone className="size-5 shrink-0 text-accent" aria-hidden /><a href={`tel:${lesson.phone.replace(/[^+\d]/g, '')}`} className="underline underline-offset-4">{lesson.phone}</a></p>
          )}
          {lesson.actions.length > 0 && <div className="mt-4"><LessonActions lesson={lesson} role={role} /></div>}
        </div>
      </div>
    </Card>
  );
}

export const LessonSection = ({ title, lessons, role, empty }) => (
  <section className="mb-10">
    <h2 className="mb-4 text-xl font-bold">{title} {lessons.length > 0 && <span className="font-normal text-muted">({lessons.length})</span>}</h2>
    {lessons.length ? <ul className="grid gap-3">{lessons.map((lesson) => <LessonCard key={lesson.id} lesson={lesson} role={role} />)}</ul> : empty}
  </section>
);

/** The API returns newest first; upcoming lessons read better with the nearest first. */
export function groupLessons(lessons) {
  const nearestFirst = [...lessons].reverse();
  return {
    pending: nearestFirst.filter((l) => l.status === 'pending'),
    confirmed: nearestFirst.filter((l) => l.status === 'confirmed'),
    upcoming: nearestFirst.filter((l) => l.status === 'pending' || l.status === 'confirmed'),
    past: lessons.filter((l) => l.status !== 'pending' && l.status !== 'confirmed'),
  };
}
