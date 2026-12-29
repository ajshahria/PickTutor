import { Heart } from 'lucide-react';
import { TutorTile } from '@/features/tutors/tutor-card';
import { privateApi, requireSession } from '@/lib/api-server';
import { LinkButton } from '@/ui/button';
import { EmptyState, PageHeading } from '@/ui/misc';

export const metadata = { title: 'Saved tutors' };

export default async function SavedPage() {
  await requireSession('/dashboard/saved');
  const { tutors } = await privateApi('/favorites');
  return (
    <>
      <PageHeading title="Saved tutors" />
      {tutors.length ? (
        <div className="grid gap-4 xl:grid-cols-2">{tutors.map((tutor) => <TutorTile key={tutor.id} tutor={tutor} />)}</div>
      ) : (
        <EmptyState icon={Heart} title="No saved tutors" action={<LinkButton href="/tutors">Find a tutor</LinkButton>}>
          Press the heart on a tutor to keep them here while you compare.
        </EmptyState>
      )}
    </>
  );
}
