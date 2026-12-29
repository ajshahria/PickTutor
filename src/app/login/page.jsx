import { redirect } from 'next/navigation';
import { AuthForm } from '@/features/account/auth-form';
import { getSession } from '@/lib/api-server';
import { googleEnabled } from '@/lib/auth';
import { safeNext } from '@/lib/next-path';

export const metadata = { title: 'Log in' };

export default async function LoginPage({ searchParams }) {
  const next = safeNext((await searchParams).next);
  if (await getSession()) redirect(next);
  return <AuthForm mode="login" next={next} google={googleEnabled} />;
}
