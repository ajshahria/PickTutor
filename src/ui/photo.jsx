'use client';
import Image from 'next/image';
import { useState } from 'react';
import { cx } from '@/lib/cx';

/** Unsplash can crop to any size. Other photos are used as they are. */
const resized = (src, width, height) =>
  src?.startsWith('https://images.unsplash.com/') ? src.replace(/([?&])w=\d+/, `$1w=${width}`).replace(/([?&])h=\d+/, `$1h=${height}`) : src;

/** Large picture that fills its box, with the person's first letter when there is no photo. */
export function Photo({ src, name, width, height, className, priority = false }) {
  const [failed, setFailed] = useState(null);
  const url = resized(src, width, height);
  if (!url || failed === url) {
    return <span className={cx('grid place-items-center bg-sun font-display text-7xl font-extrabold text-sun-ink', className)} aria-hidden>{name?.[0]?.toUpperCase()}</span>;
  }
  return (
    <Image key={url} src={url} alt="" width={width} height={height} unoptimized priority={priority} referrerPolicy="no-referrer"
      onError={() => setFailed(url)} className={cx('bg-surface-secondary object-cover', className)} />
  );
}
