import { AccountForm } from '@/features/account/account-form';
import { requireSession } from '@/lib/api-server';
import { PageHeading } from '@/ui/misc';

export const metadata = { title: 'Account' };

export default async function AccountPage() {
  const { user } = await requireSession('/dashboard/account');
  return (
    <>
      <PageHeading title="Account" />
      <AccountForm user={{ name: user.name, image: user.image, email: user.email }} />
    </>
  );
}
