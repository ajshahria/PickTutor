'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Button as AriaButton, Dropdown, Label } from '@heroui/react';
import { Menu } from 'lucide-react';
import { useAccount } from '@/features/account/account-context';
import { cx } from '@/lib/cx';
import { Avatar } from '@/ui/avatar';
import { Button, LinkButton } from '@/ui/button';
import { SidePanel } from '@/ui/dialog';
import { Logo } from '@/ui/logo';
import { Notifications } from './notifications';
import { ThemeToggle } from './theme-toggle';

const mainLinks = [
  { href: '/tutors', label: 'Find a tutor' },
  { href: '/how-it-works', label: 'How it works' },
];

const accountLinks = ({ tutor, role }) => [
  { href: '/dashboard/lessons', label: 'My lessons' },
  { href: '/dashboard/saved', label: 'Saved tutors' },
  ...(tutor ? [{ href: '/dashboard/teaching', label: 'Teaching' }] : []),
  { href: '/dashboard/tutor-profile', label: tutor ? 'Tutor profile' : 'Become a tutor' },
  { href: '/dashboard/account', label: 'Account' },
  ...(role === 'admin' ? [{ href: '/admin/tutors', label: 'Approve tutors' }] : []),
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const account = useAccount();
  const { user, isPending, signOut } = account;
  const [open, setOpen] = useState(false);
  const isCurrent = (href) => pathname === href || pathname.startsWith(`${href}/`);
  const links = accountLinks(account);
  const joinLink = { href: '/dashboard/tutor-profile', label: 'Become a tutor' };

  const panelLink = ({ href, label }) => (
    <li key={href}>
      <Link href={href} onClick={() => setOpen(false)} aria-current={isCurrent(href) ? 'page' : undefined}
        className={cx('block rounded-lg px-3 py-2.5 text-lg', isCurrent(href) ? 'bg-accent-soft font-semibold text-accent-soft-foreground' : 'hover:bg-surface-secondary')}>
        {label}
      </Link>
    </li>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2">Skip to content</a>
      <div className="page flex h-16 items-center gap-2">
        <Logo />
        <nav aria-label="Main" className="ml-6 hidden md:block">
          <ul className="flex gap-1">
            {[...mainLinks, ...(account.tutor ? [] : [joinLink])].map(({ href, label }) => (
              <li key={href}>
                <Link href={href} aria-current={isCurrent(href) ? 'page' : undefined}
                  className={cx('block rounded-lg px-3 py-2 font-medium hover:bg-surface-secondary', isCurrent(href) && 'text-accent underline decoration-2 underline-offset-8')}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle />
          {user && <Notifications />}
          <div className={cx('hidden items-center gap-1 md:flex', isPending && 'invisible')}>
            {user ? (
              <Dropdown>
                <AriaButton className="h-auto min-h-11 rounded-full bg-transparent p-1" aria-label={`Account menu for ${user.name}`}>
                  <Avatar src={user.image} name={user.name} size={36} />
                </AriaButton>
                <Dropdown.Popover placement="bottom end" className="min-w-52">
                  <Dropdown.Menu aria-label="Account" onAction={(key) => (key === 'sign-out' ? signOut() : router.push(key))}>
                    {links.map(({ href, label }) => (
                      <Dropdown.Item key={href} id={href} textValue={label}><Label>{label}</Label></Dropdown.Item>
                    ))}
                    <Dropdown.Item id="sign-out" textValue="Log out"><Label>Log out</Label></Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown.Popover>
              </Dropdown>
            ) : (
              <>
                <LinkButton look="ghost" size="sm" href="/login">Log in</LinkButton>
                <LinkButton size="sm" href="/register">Sign up</LinkButton>
              </>
            )}
          </div>
          <Button look="ghost" size="icon" className="md:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
            <Menu className="size-6" aria-hidden />
          </Button>
        </div>
      </div>

      <SidePanel open={open} onClose={() => setOpen(false)} title="Menu">
        <nav aria-label="Mobile">
          <ul className="space-y-1">
            {mainLinks.map(panelLink)}
            {user ? links.map(panelLink) : panelLink(joinLink)}
          </ul>
        </nav>
        <div className="mt-6 flex flex-col gap-2 border-t border-separator pt-6">
          {user ? (
            <Button look="outline" onClick={() => { setOpen(false); signOut(); }}>Log out</Button>
          ) : (
            <>
              <LinkButton href="/register" onClick={() => setOpen(false)}>Sign up</LinkButton>
              <LinkButton look="outline" href="/login" onClick={() => setOpen(false)}>Log in</LinkButton>
            </>
          )}
        </div>
      </SidePanel>
    </header>
  );
}
