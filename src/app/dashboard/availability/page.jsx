import { redirect } from 'next/navigation';
import { AvailabilityForm } from '@/features/teaching/availability-form';
import { StatusNotice } from '@/features/teaching/status-notice';
import { privateApi, requireSession } from '@/lib/api-server';
import { PageHeading } from '@/ui/misc';

export const metadata = { title: 'Weekly hours' };

export default async function AvailabilityPage() {
  await requireSession('/dashboard/availability');
  const { tutor } = await privateApi('/me/tutor');
  if (!tutor) redirect('/dashboard/tutor-profile');
  return (
    <>
      <PageHeading title="Weekly hours">Students can request lessons only inside these hours.</PageHeading>
      <StatusNotice tutor={tutor} />
      <AvailabilityForm tutor={tutor} />
    </>
  );
}
