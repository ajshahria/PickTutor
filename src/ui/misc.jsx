import { cx } from '@/lib/cx';

const tones = {
  neutral: 'bg-surface-secondary text-foreground',
  accent: 'bg-accent-soft text-accent-soft-foreground',
  warning: 'bg-warning-soft text-warning-soft-foreground',
  danger: 'bg-danger-soft text-danger-soft-foreground',
};

export const Badge = ({ tone = 'neutral', className, children }) => (
  <span className={cx('inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-sm font-medium', tones[tone], className)}>{children}</span>
);

export const Card = ({ as: Tag = 'div', className, ...props }) => (
  <Tag className={cx('rounded-2xl border border-border bg-surface', className)} {...props} />
);

export const EmptyState = ({ icon: Icon, title, children, action }) => (
  <div className="rounded-2xl border border-dashed border-control px-6 py-14 text-center">
    {Icon && <Icon className="mx-auto mb-4 size-9 text-accent" strokeWidth={1.6} aria-hidden />}
    <h2 className="text-xl font-bold">{title}</h2>
    <p className="mx-auto mt-2 max-w-md text-muted">{children}</p>
    {action && <div className="mt-6">{action}</div>}
  </div>
);

export const Skeleton = ({ className }) => <div className={cx('animate-pulse rounded-xl bg-surface-secondary', className)} aria-hidden />;

/** Bold opening of a public page. */
export const PageBand = ({ title, text, children }) => (
  <header className="bg-sun text-sun-ink">
    <div className="page py-10 sm:py-14">
      <h1 className="text-5xl font-extrabold leading-none sm:text-6xl">{title}</h1>
      {text && <p className="mt-4 max-w-2xl text-xl font-medium">{text}</p>}
      {children}
    </div>
  </header>
);

export const PageHeading = ({ title, children }) => (
  <header className="mb-8">
    <h1 className="text-4xl font-extrabold sm:text-5xl">{title}</h1>
    {children && <p className="mt-3 max-w-2xl text-xl text-muted">{children}</p>}
  </header>
);
