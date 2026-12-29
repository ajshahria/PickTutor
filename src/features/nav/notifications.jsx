'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button as AriaButton, Popover } from '@heroui/react';
import { Bell } from 'lucide-react';
import { api } from '@/lib/api-client';
import { cx } from '@/lib/cx';
import { buttonClass } from '@/ui/button';
import { LocalTime } from '@/ui/local-time';

export function Notifications() {
  const pathname = usePathname();
  const [state, setState] = useState({ unread: 0, items: [] });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let active = true;
    // Checked again on every page change, which is often enough without constant polling.
    api.get('/notifications').then((data) => active && setState(data)).catch(() => {});
    return () => { active = false; };
  }, [pathname]);

  const change = (next) => {
    setOpen(next);
    if (next && state.unread) {
      api.post('/notifications/read').catch(() => {});
      setState((current) => ({ ...current, unread: 0 }));
    }
  };

  return (
    <Popover isOpen={open} onOpenChange={change}>
      <AriaButton className={buttonClass({ look: 'ghost', size: 'icon', className: 'relative bg-transparent p-0 text-foreground' })}
        aria-label={state.unread ? `Notifications, ${state.unread} unread` : 'Notifications'}>
        <Bell className="size-5" aria-hidden />
        {state.unread > 0 && (
          <span className="absolute right-1 top-1 grid min-w-4.5 place-items-center rounded-full bg-action px-1 text-xs font-bold leading-4.5 text-action-foreground">{state.unread}</span>
        )}
      </AriaButton>
      <Popover.Content placement="bottom end" className="w-80 max-w-[90vw]">
        <Popover.Dialog className="p-2" aria-label="Notifications">
          {state.items.length === 0 && <p className="p-4 text-center text-muted">Nothing new yet.</p>}
          <ul className="max-h-96 overflow-y-auto">
            {state.items.map((item) => (
              <li key={item.id}>
                <Link href={item.link} onClick={() => setOpen(false)} className={cx('block rounded-lg px-3 py-2.5 hover:bg-surface-secondary', !item.read && 'font-semibold')}>
                  {item.text}
                  <LocalTime value={item.createdAt} className="block text-sm font-normal text-muted" />
                </Link>
              </li>
            ))}
          </ul>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  );
}
