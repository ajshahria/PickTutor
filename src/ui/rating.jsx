import { Star } from 'lucide-react';
import { plural } from '@/lib/options';
import { cx } from '@/lib/cx';

export function Rating({ value, count, className }) {
  if (!count) return <span className={cx('text-sm text-muted', className)}>New tutor</span>;
  return (
    <span className={cx('inline-flex items-center gap-1 whitespace-nowrap', className)}>
      <Star className="size-4 fill-star text-star" aria-hidden />
      <span className="font-bold tabular-nums">{value.toFixed(1)}</span>
      <span className="sr-only">out of 5,</span>
      <span className="text-sm text-muted">{plural(count, 'review')}</span>
    </span>
  );
}

export const Stars = ({ value }) => (
  <span className="inline-flex" role="img" aria-label={`${value} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((star) => (
      <Star key={star} className={cx('size-4', star <= value ? 'fill-star text-star' : 'text-border')} aria-hidden />
    ))}
  </span>
);
