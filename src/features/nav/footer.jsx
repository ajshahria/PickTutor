import Link from 'next/link';
import { Logo } from '@/ui/logo';

const groups = [
  { title: 'Learn', links: [['/tutors', 'Find a tutor'], ['/how-it-works', 'How it works'], ['/faq', 'Questions']] },
  { title: 'Teach', links: [['/dashboard/tutor-profile', 'Become a tutor'], ['/dashboard/teaching', 'Teaching dashboard']] },
  { title: 'PickTutor', links: [['/about', 'About'], ['/privacy', 'Privacy'], ['/terms', 'Terms']] },
];

export const Footer = () => (
  <footer className="bg-ink text-white">
    <div className="page grid gap-10 py-14 sm:grid-cols-[1.4fr_2fr]">
      <div>
        <Logo />
        <p className="mt-4 max-w-xs text-white/75">Find a tutor, pick a time that suits you, and start learning.</p>
      </div>
      <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
        {groups.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className="font-semibold">{title}</h2>
            <ul className="mt-2">
              {links.map(([href, label]) => (
                <li key={href}><Link href={href} className="inline-block py-1.5 text-white/75 hover:text-white hover:underline">{label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </div>
    <p className="page border-t border-white/20 py-5 text-sm text-white/75">
      This is a demo project. Tutors, lessons and reviews are sample data, and the portraits are stock photos.
    </p>
  </footer>
);
