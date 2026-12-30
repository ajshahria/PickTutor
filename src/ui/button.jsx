import Link from 'next/link';
import { LoaderCircle } from 'lucide-react';
import { cx } from '@/lib/cx';

const base = 'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60';
const looks = {
  // One main action per view.
  action: 'bg-action text-action-foreground hover:bg-action-hover',
  solid: 'bg-accent text-accent-foreground hover:bg-accent-hover',
  outline: 'border border-control bg-surface hover:bg-surface-secondary',
  ghost: 'hover:bg-surface-secondary',
  danger: 'bg-danger-soft text-danger-soft-foreground hover:bg-danger-soft-hover',
};
const sizes = { sm: 'min-h-10 px-3.5 text-sm', md: 'min-h-11 px-5', lg: 'min-h-13 px-7 text-lg', icon: 'size-11 shrink-0' };

export const buttonClass = ({ look = 'solid', size = 'md', className } = {}) => cx(base, looks[look], sizes[size], className);

export function Button({ look, size, className, busy = false, children, type = 'button', disabled, ...props }) {
  return (
    <button type={type} disabled={disabled || busy} aria-busy={busy || undefined} className={buttonClass({ look, size, className })} {...props}>
      {busy && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}

export const LinkButton = ({ look, size, className, ...props }) => <Link className={buttonClass({ look, size, className })} {...props} />;
