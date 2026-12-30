'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import { authClient } from '@/lib/auth-client';
import { clearToken } from '@/lib/api-client';
import { TimesArt } from '@/features/home/art';
import { DEMO_EMAILS, DEMO_PASSWORD, demoEnabled } from '@/lib/demo';
import { Button } from '@/ui/button';
import { Field, FormError } from '@/ui/form';

const GoogleIcon = () => (
  <svg viewBox="0 0 48 48" className="size-5" aria-hidden>
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

const check = ({ name, email, password }, isSignUp) => ({
  ...(isSignUp && name.trim().length < 2 && { name: 'Enter your name.' }),
  ...(!/^\S+@\S+\.\S+$/.test(email) && { email: 'Enter a valid email address.' }),
  ...(isSignUp ? password.length < 8 && { password: 'Use at least 8 characters.' } : !password && { password: 'Enter your password.' }),
});

const googleFailures = {
  account_not_linked: 'You already have an account with this email address. Log in with your password instead.',
  access_denied: 'Google sign-in was cancelled.',
};

export function AuthForm({ mode, next, google, googleError }) {
  const isSignUp = mode === 'register';
  const [values, setValues] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [failure, setFailure] = useState(googleError ? googleFailures[googleError] || 'Google sign-in did not work. Please try again.' : '');
  const [busy, setBusy] = useState(null);
  const [visible, setVisible] = useState(false);
  const set = (key) => (event) => setValues({ ...values, [key]: event.target.value });

  const run = async (label, action) => {
    setBusy(label);
    setFailure('');
    const { error } = await action().catch(() => ({ error: { message: 'We could not reach PickTutor. Please try again.' } }));
    if (error) {
      setFailure(error.message || 'That did not work. Please try again.');
      setBusy(null);
      return;
    }
    if (label === 'google') return; // the browser is leaving for Google
    clearToken();
    // A full page load, because Next may have cached "go to login" for pages that were closed to visitors.
    window.location.assign(next);
  };

  const submit = (event) => {
    event.preventDefault();
    const found = check(values, isSignUp);
    setErrors(found);
    if (Object.keys(found).length) return;
    const { name, email, password } = values;
    run('form', () => (isSignUp ? authClient.signUp.email({ name: name.trim(), email, password }) : authClient.signIn.email({ email, password })));
  };

  const demo = (who) => run(who, () => authClient.signIn.email({ email: DEMO_EMAILS[who], password: DEMO_PASSWORD }));
  const otherPage = `${isSignUp ? '/login' : '/register'}?next=${encodeURIComponent(next)}`;

  return (
    <div className="grid min-h-[calc(100dvh-4rem)] lg:grid-cols-2">
      <div className="hidden flex-col justify-between gap-12 bg-sun p-12 text-sun-ink lg:flex xl:p-16">
        <p className="max-w-lg text-balance font-display text-6xl font-extrabold leading-[0.98] tracking-tight">Your next lesson is a few clicks away.</p>
        <TimesArt />
      </div>
      <div className="mx-auto w-full max-w-md self-center px-5 py-12">
        <h1 className="text-4xl font-extrabold">{isSignUp ? 'Create your account' : 'Welcome back'}</h1>
        <p className="mt-2 text-muted">
          {isSignUp ? 'Free for students. You can add a tutor profile later.' : 'Log in to book and manage your lessons.'}
        </p>

        {demoEnabled && (
          <div className="mt-6 rounded-2xl bg-accent-soft p-4 text-accent-soft-foreground">
            <p className="font-semibold">Just looking around?</p>
            <p className="text-sm">Try a shared demo account. No sign-up needed.</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button look="outline" size="sm" className="text-foreground" busy={busy === 'student'} disabled={Boolean(busy)} onClick={() => demo('student')}>Try as student</Button>
              <Button look="outline" size="sm" className="text-foreground" busy={busy === 'tutor'} disabled={Boolean(busy)} onClick={() => demo('tutor')}>Try as tutor</Button>
            </div>
          </div>
        )}

        <form onSubmit={submit} noValidate className="mt-6 flex flex-col gap-4">
          <FormError>{failure}</FormError>
          {isSignUp && (
            <Field label="Full name" error={errors.name}>
              {(props) => <input {...props} autoComplete="name" maxLength={60} value={values.name} onChange={set('name')} />}
            </Field>
          )}
          <Field label="Email" error={errors.email}>
            {(props) => <input {...props} type="email" autoComplete="email" value={values.email} onChange={set('email')} />}
          </Field>
          <Field label="Password" hint={isSignUp ? 'At least 8 characters.' : undefined} error={errors.password}>
            {(props) => (
              <div className="relative">
                <input {...props} className="field pr-12" type={visible ? 'text' : 'password'} maxLength={128}
                  autoComplete={isSignUp ? 'new-password' : 'current-password'} value={values.password} onChange={set('password')} />
                <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-xl text-muted hover:text-foreground">
                  {visible ? <EyeOff className="size-5" aria-hidden /> : <Eye className="size-5" aria-hidden />}
                </button>
              </div>
            )}
          </Field>
          <Button type="submit" busy={busy === 'form'} disabled={Boolean(busy)}>{isSignUp ? 'Create account' : 'Log in'}</Button>
        </form>

        {google && (
          <Button look="outline" className="mt-3 w-full" busy={busy === 'google'} disabled={Boolean(busy)}
            onClick={() => run('google', () => authClient.signIn.social({ provider: 'google', callbackURL: next, errorCallbackURL: `/login?next=${encodeURIComponent(next)}` }))}>
            <GoogleIcon /> Continue with Google
          </Button>
        )}

        <p className="mt-6 text-center text-muted">
          {isSignUp ? 'Already have an account?' : 'New to PickTutor?'}{' '}
          <Link href={otherPage} className="font-semibold text-accent underline underline-offset-4">{isSignUp ? 'Log in' : 'Sign up'}</Link>
        </p>
      </div>
    </div>
  );
}
