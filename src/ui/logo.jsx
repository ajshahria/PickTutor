import Link from 'next/link';

/** Four calendar slots, one of them picked. */
export const LogoMark = ({ className = 'size-8' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden>
    <g fill="currentColor">
      <rect x="2" y="2" width="12" height="12" rx="3.5" />
      <rect x="17" y="2" width="13" height="12" rx="3.5" opacity="0.35" />
      <rect x="2" y="17" width="12" height="13" rx="3.5" opacity="0.35" />
    </g>
    <rect x="15.5" y="15.5" width="16" height="16" rx="4.5" fill="var(--sun)" />
    <path d="m19.6 23.8 2.9 2.9 5-5.8" fill="none" stroke="var(--sun-ink)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Logo = () => (
  <Link href="/" className="inline-flex items-center gap-2.5 rounded-lg font-display text-xl font-extrabold tracking-tight sm:text-2xl">
    <LogoMark />
    PickTutor
  </Link>
);
