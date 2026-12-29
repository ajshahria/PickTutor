import Link from 'next/link';

/** Wordmark with a small "queue" of three dots, the first one ready to go. */
export const Logo = () => (
  <Link href="/" className="inline-flex items-center gap-2.5 rounded-lg font-display text-xl font-extrabold tracking-tight">
    <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
      <rect width="32" height="32" rx="9" fill="var(--accent)" />
      <circle cx="9" cy="20" r="2.6" fill="var(--accent-foreground)" opacity="0.45" />
      <circle cx="15.5" cy="17" r="3" fill="var(--accent-foreground)" opacity="0.75" />
      <circle cx="23" cy="12.5" r="3.8" fill="var(--action)" />
    </svg>
    MediQueue
  </Link>
);
