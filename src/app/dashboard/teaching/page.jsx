import { redirect } from 'next/navigation';
import { LessonSection, groupLessons } from '@/features/lessons/lesson-list';
import { StatusNotice } from '@/features/teaching/status-notice';
import { privateApi, requireSession } from '@/lib/api-server';
import { PageHeading } from '@/ui/misc';

export const metadata = { title: 'Teaching' };

export default async function TeachingPage() {
  await requireSession('/dashboard/teaching');
  const [{ tutor }, { lessons }] = await Promise.all([privateApi('/me/tutor'), privateApi('/lessons?as=tutor')]);
  if (!tutor) redirect('/dashboard/tutor-profile');
  const { pending, confirmed, past } = groupLessons(lessons);
  return (
    <>
      <PageHeading title="Requests and lessons" />
      <StatusNotice tutor={tutor} />
      <LessonSection title="New requests" role="tutor" lessons={pending} empty={<p className="text-muted">No open requests. New ones appear here.</p>} />
      <LessonSection title="Upcoming" role="tutor" lessons={confirmed} empty={<p className="text-muted">No confirmed lessons yet.</p>} />
      {past.length > 0 && <LessonSection title="Past" role="tutor" lessons={past.slice(0, 20)} />}
    </>
  );
}
