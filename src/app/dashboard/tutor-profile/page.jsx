import { ProfileForm } from '@/features/teaching/profile-form';
import { StatusNotice } from '@/features/teaching/status-notice';
import { privateApi, requireSession } from '@/lib/api-server';
import { PageHeading } from '@/ui/misc';

export const metadata = { title: 'Tutor profile' };

export default async function TutorProfilePage() {
  const { user } = await requireSession('/dashboard/tutor-profile');
  const { tutor } = await privateApi('/me/tutor');
  return (
    <>
      {tutor
        ? <PageHeading title="Tutor profile" />
        : <PageHeading title="Become a tutor">Four short steps. You can change everything later.</PageHeading>}
      {tutor && <StatusNotice tutor={tutor} />}
      <ProfileForm tutor={tutor} user={{ name: user.name, image: user.image }} />
    </>
  );
}
