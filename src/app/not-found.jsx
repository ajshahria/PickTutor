import { LinkButton } from '@/ui/button';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="page py-24 text-center">
      <h1 className="text-4xl font-bold">We could not find that page</h1>
      <p className="mx-auto mt-3 max-w-md text-lg text-muted">The link may be old, or the tutor is no longer listed.</p>
      <LinkButton href="/tutors" className="mt-8">Find a tutor</LinkButton>
    </div>
  );
}
