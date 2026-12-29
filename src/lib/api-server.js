import 'server-only';
import { cache } from 'react';
import { headers } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import { auth } from './auth';
import { ApiError, request } from './api';

export const getSession = cache(async () => auth.api.getSession({ headers: await headers() }));

export async function requireSession(path) {
  const session = await getSession();
  if (!session) redirect(`/login?next=${encodeURIComponent(path)}`);
  return session;
}

const getToken = cache(async () => (await auth.api.getToken({ headers: await headers() })).token);

/** Data anyone may see. A missing record becomes the 404 page. */
export async function publicApi(path, options) {
  try {
    return await request(path, options);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
}

/** Data for the signed-in person. Call `requireSession` first. */
export async function privateApi(path) {
  try {
    return await request(path, { token: await getToken() });
  } catch (error) {
    if (error instanceof ApiError && (error.status === 403 || error.status === 404)) notFound();
    throw error;
  }
}
