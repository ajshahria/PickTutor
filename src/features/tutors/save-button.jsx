'use client';
import { usePathname, useRouter } from 'next/navigation';
import { Heart } from 'lucide-react';
import { useAccount } from '@/features/account/account-context';
import { cx } from '@/lib/cx';

export function SaveButton({ tutor, withLabel = false }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, favorites, toggleFavorite } = useAccount();
  const saved = favorites.includes(tutor.id);
  const click = () => (user ? toggleFavorite(tutor) : router.push(`/login?next=${encodeURIComponent(pathname)}`));
  return (
    <button type="button" onClick={click} aria-pressed={saved} aria-label={withLabel ? undefined : `Save ${tutor.name}`}
      className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl px-2.5 font-medium transition-colors hover:bg-surface-secondary">
      <Heart className={cx('size-5', saved ? 'fill-action text-action' : 'text-muted')} aria-hidden />
      {withLabel && (saved ? 'Saved' : 'Save')}
    </button>
  );
}
