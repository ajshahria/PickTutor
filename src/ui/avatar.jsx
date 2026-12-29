'use client';
import Image from 'next/image';
import { useState } from 'react';
import { cx } from '@/lib/cx';

const initials = (name = '') => name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || '?';

/** Photo with the person's initials as a fallback when there is no photo or it does not load. */
export function Avatar({ src, name, size = 48, className, priority = false }) {
  const [failed, setFailed] = useState(null);
  const shape = cx('shrink-0 overflow-hidden bg-accent-soft', className || 'rounded-full');
  if (!src || failed === src) {
    return (
      <span className={cx(shape, 'inline-grid place-items-center font-display font-bold text-accent-soft-foreground')} style={{ width: size, height: size, fontSize: size * 0.36 }} aria-hidden>
        {initials(name)}
      </span>
    );
  }
  return (
    <Image src={src} alt="" width={size} height={size} unoptimized priority={priority} referrerPolicy="no-referrer" onError={() => setFailed(src)}
      className={cx(shape, 'object-cover')} style={{ width: size, height: size }} />
  );
}
