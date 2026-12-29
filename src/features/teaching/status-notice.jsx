import Link from 'next/link';

const linkClass = 'font-semibold underline underline-offset-4';

/** Tells tutors what still stands between them and new students. */
export function StatusNotice({ tutor }) {
  const messages = [];
  if (tutor.status === 'pending') messages.push(<>Your profile is waiting for approval. Students can find you once it is approved.</>);
  if (tutor.status === 'rejected') messages.push(<>Your profile was not approved. <Link className={linkClass} href="/dashboard/tutor-profile">Review your details</Link>.</>);
  if (!tutor.weekly.length) messages.push(<>You have no weekly hours yet, so nobody can book you. <Link className={linkClass} href="/dashboard/availability">Set your hours</Link>.</>);
  if (!messages.length) return null;
  return (
    <div className="mb-8 space-y-1 rounded-xl bg-warning-soft px-5 py-4 text-warning-soft-foreground">
      {messages.map((message, index) => <p key={index}>{message}</p>)}
    </div>
  );
}
