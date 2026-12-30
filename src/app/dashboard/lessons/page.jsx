import { CalendarPlus } from 'lucide-react';
import { LessonSection, groupLessons } from '@/features/lessons/lesson-list';
import { privateApi, requireSession } from '@/lib/api-server';
import { LinkButton } from '@/ui/button';
import { EmptyState, PageHeading } from '@/ui/misc';

export const metadata = { title: 'My lessons' };

export default async function LessonsPage() {
  await requireSession('/dashboard/lessons');
  const { upcoming, past } = groupLessons((await privateApi('/lessons')).lessons);
  return (
    <>
      <PageHeading title="My lessons" />
      <LessonSection title="Upcoming" role="student" lessons={upcoming} empty={
        <EmptyState icon={CalendarPlus} title="Nothing booked yet" action={<LinkButton href="/tutors">Find a tutor</LinkButton>}>
          Many tutors offer a free 30-minute trial, which is an easy way to begin.
        </EmptyState>
      } />
      {past.length > 0 && <LessonSection title="Past" role="student" lessons={past} />}
    </>
  );
}
