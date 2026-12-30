'use client';
import { useLayoutEffect, useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/ui/button';

const subscribe = (notify) => {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributeFilter: ['class'] });
  return () => observer.disconnect();
};
const isDark = () => document.documentElement.classList.contains('dark');

const applySaved = `try{var c=document.documentElement.classList;c.remove('light','dark');c.add(localStorage.getItem('theme')==='dark'?'dark':'light')}catch{}`;

/** Runs before the page is painted, so dark mode never flashes white. Next draws 404 pages in the browser, where inline scripts do not run; the effect covers those. */
export function ThemeScript() {
  useLayoutEffect(() => {
    try { document.documentElement.classList.add(localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'); } catch {}
  }, []);
  return <script type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: applySaved }} />;
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  const toggle = () => {
    const next = isDark() ? 'light' : 'dark';
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(next);
    localStorage.setItem('theme', next);
  };
  return (
    <Button look="ghost" size="icon" onClick={toggle} aria-label={dark ? 'Use light colours' : 'Use dark colours'}>
      {dark ? <Sun className="size-5" aria-hidden /> : <Moon className="size-5" aria-hidden />}
    </Button>
  );
}
