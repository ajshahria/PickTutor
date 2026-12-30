'use client';
import { useId } from 'react';
import { cx } from '@/lib/cx';

/**
 * Label, control, hint and error wired together for screen readers.
 * `children` receives the props that belong on the control.
 */
export function Field({ label, hint, error, optional = false, className, children }) {
  const id = useId();
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="font-semibold">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      {hint && <p id={`${id}-hint`} className="-mt-1 text-sm text-muted">{hint}</p>}
      {children({ id, className: 'field', 'aria-describedby': described, 'aria-invalid': error ? true : undefined })}
      {error && <p id={`${id}-error`} role="alert" className="text-sm font-medium text-danger">{error}</p>}
    </div>
  );
}

export const FormError = ({ children }) =>
  children ? <p role="alert" className="rounded-xl bg-danger-soft px-4 py-3 text-danger-soft-foreground">{children}</p> : null;

/** A row of choices where one or several can be active. */
export function Chips({ legend, hint, options, value, onChange, multiple = false, className }) {
  const selected = multiple ? value : [value];
  const toggle = (option) => {
    if (!multiple) return onChange(option);
    return onChange(selected.includes(option) ? selected.filter((v) => v !== option) : [...selected, option]);
  };
  const entries = Array.isArray(options) ? options.map((o) => [o, o]) : Object.entries(options);
  return (
    <fieldset className={className}>
      <legend className="font-semibold">{legend}</legend>
      {hint && <p className="text-sm text-muted">{hint}</p>}
      <div className="mt-2 flex flex-wrap gap-2">
        {entries.map(([key, label]) => (
          <button key={key} type="button" aria-pressed={selected.includes(key)} onClick={() => toggle(key)}
            className={cx('min-h-10 rounded-lg border px-3.5 text-sm font-medium transition-colors',
              selected.includes(key) ? 'border-accent bg-accent text-accent-foreground' : 'border-control bg-surface hover:bg-surface-secondary')}>
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
