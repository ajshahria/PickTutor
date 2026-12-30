import { ShieldCheck } from 'lucide-react';
import { ApprovalList } from '@/features/teaching/approval-list';
import { privateApi, requireSession } from '@/lib/api-server';
import { EmptyState, PageHeading } from '@/ui/misc';

export const metadata = { title: 'Approve tutors' };

export default async function AdminTutorsPage() {
  await requireSession('/admin/tutors');
  // The API answers 403 for everyone except admins, which shows the 404 page.
  const { tutors } = await privateApi('/admin/tutors');
  const waitingFirst = [...tutors].sort((a, b) => (b.status === 'pending') - (a.status === 'pending'));
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <PageHeading title="Approve tutors">Profiles created by real accounts. Sample tutors are not shown.</PageHeading>
      {tutors.length ? <ApprovalList tutors={waitingFirst} /> : <EmptyState icon={ShieldCheck} title="No profiles yet">New tutor profiles appear here for you to check.</EmptyState>}
    </div>
  );
}
