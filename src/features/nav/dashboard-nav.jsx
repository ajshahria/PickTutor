'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CalendarDays, CircleUser, Heart, IdCard, Inbox, Clock } from 'lucide-react';
import { useAccount } from '@/features/account/account-context';
import { cx } from '@/lib/cx';

export function DashboardNav() {
  const pathname = usePathname();
  const { tutor } = useAccount();
  const nav = useRef(null);

  // On phones the links are one scrolling row. Keep the current one in view.
  useEffect(() => {
    const current = nav.current.querySelector('[aria-current]');
    if (current) nav.current.scrollLeft = current.offsetLeft - nav.current.offsetLeft - 20;
  }, [pathname, tutor]);

  const groups = [
    { title: 'Learning', links: [['/dashboard/lessons', 'My lessons', CalendarDays], ['/dashboard/saved', 'Saved tutors', Heart]] },
    {
      title: 'Teaching',
      links: tutor
        ? [['/dashboard/teaching', 'Requests and lessons', Inbox], ['/dashboard/availability', 'Weekly hours', Clock], ['/dashboard/tutor-profile', 'Tutor profile', IdCard]]
        : [['/dashboard/tutor-profile', 'Become a tutor', IdCard]],
    },
    { title: 'You', links: [['/dashboard/account', 'Account', CircleUser]] },
  ];
  return (
    <nav ref={nav} aria-label="Dashboard" className="-mx-5 overflow-x-auto px-5 pb-1 lg:mx-0 lg:overflow-visible lg:px-0">
      <div className="flex gap-1 lg:flex-col lg:gap-6">
        {groups.map(({ title, links }) => (
          <div key={title}>
            <h2 className="mb-1.5 hidden px-3 text-sm font-medium text-muted lg:block">{title}</h2>
            <ul className="flex gap-1 lg:flex-col">
              {links.map(([href, label, Icon]) => (
                <li key={href}>
                  <Link href={href} aria-current={pathname === href ? 'page' : undefined}
                    className={cx('flex min-h-11 items-center gap-3 whitespace-nowrap rounded-xl px-3 font-medium', pathname === href ? 'bg-accent-soft text-accent-soft-foreground' : 'hover:bg-surface-secondary')}>
                    <Icon className="size-5" aria-hidden />{label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}
