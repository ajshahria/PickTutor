'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { CircleCheck } from 'lucide-react';
import { useAccount } from '@/features/account/account-context';
import { api } from '@/lib/api-client';
import { cx } from '@/lib/cx';
import { DEMO_TUTOR, demoEnabled } from '@/lib/demo';
import { lessonPrice, money } from '@/lib/options';
import { Button, LinkButton } from '@/ui/button';
import { Dialog } from '@/ui/dialog';
import { Field, FormError } from '@/ui/form';
import { formatTime } from '@/ui/local-time';
import { SlotPicker } from './slot-picker';

/** Only one sample tutor has a login, so visitors who want to see the tutor's side need to know which. */
const DemoHint = ({ slug }) => (
  <p className="mt-4 rounded-xl bg-accent-soft p-4 text-left text-accent-soft-foreground">
    {slug === DEMO_TUTOR.slug
      ? <>Want to see the other side? Log out, choose “Try as tutor” and accept this request yourself.</>
      : <>This is a sample tutor, so nobody will answer. To see a request accepted, book <Link href={`/tutors/${DEMO_TUTOR.slug}`} className="font-semibold underline underline-offset-4">{DEMO_TUTOR.name}</Link> and then choose “Try as tutor” on the login page.</>}
  </p>
);

const TIME_PROBLEMS = ['slot_taken', 'slot_unavailable', 'student_busy'];

export function BookingPanel({ tutor, initialType, initialTime }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, tutor: ownProfile, isPending } = useAccount();
  const [type, setType] = useState(initialType === 'regular' || !tutor.trial.enabled ? 'regular' : 'trial');
  const [time, setTime] = useState(initialTime);
  const [reloadKey, setReloadKey] = useState(0);
  const [step, setStep] = useState('choose'); // choose → details → done
  const [form, setForm] = useState({ phone: '', note: '' });
  const [phoneError, setPhoneError] = useState('');
  const [failure, setFailure] = useState('');
  const [busy, setBusy] = useState(false);

  const changeType = (next) => { setType(next); setTime(null); setFailure(''); };
  const next = () => {
    if (!user) {
      const back = `${pathname}?type=${type}&at=${encodeURIComponent(time)}`;
      router.push(`/login?next=${encodeURIComponent(back)}`);
      return;
    }
    setFailure('');
    setStep('details');
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!/^\+?[\d\s()-]{7,20}$/.test(form.phone.trim())) return setPhoneError('Enter a valid phone number.');
    setPhoneError('');
    setFailure('');
    setBusy(true);
    try {
      await api.post('/lessons', { tutor: tutor.slug, type, startAt: time, ...form });
      setStep('done');
    } catch (error) {
      setFailure(error.message);
      if (TIME_PROBLEMS.includes(error.code)) {
        // Back to the calendar with fresh times and an explanation.
        setStep('choose');
        setTime(null);
        setReloadKey((key) => key + 1);
      }
    } finally {
      setBusy(false);
    }
  };

  const close = () => {
    if (step === 'done') { setTime(null); setReloadKey((key) => key + 1); }
    setStep('choose');
  };

  const kinds = [...(tutor.trial.enabled ? [['trial', 'Trial', '30 min']] : []), ['regular', 'Lesson', '60 min']];

  return (
    <div>
      <div className="mb-5 grid auto-cols-fr grid-flow-col gap-2" role="group" aria-label="Lesson type">
        {kinds.map(([key, label, length]) => (
          <button key={key} type="button" aria-pressed={type === key} onClick={() => changeType(key)}
            className={cx('rounded-xl border-2 px-3 py-2.5 text-left transition-colors', type === key ? 'border-accent bg-accent-soft text-accent-soft-foreground' : 'border-border hover:border-control')}>
            <span className="block font-semibold">{label}, {length}</span>
            <span className="text-lg font-bold">{money(lessonPrice(tutor, key))}</span>
          </button>
        ))}
      </div>

      {step === 'choose' && failure && <div className="mb-4"><FormError>{failure}</FormError></div>}
      <SlotPicker slug={tutor.slug} type={type} value={time} onChange={(iso) => { setTime(iso); setFailure(''); }} reloadKey={reloadKey} />

      {ownProfile?.slug === tutor.slug ? (
        <div className="mt-5 rounded-xl bg-surface-secondary p-4">
          <p>This is your own profile. Students see these free times.</p>
          <LinkButton href="/dashboard/availability" look="outline" className="mt-3 w-full">Edit weekly hours</LinkButton>
        </div>
      ) : (
        <>
          <Button look="action" size="lg" className="mt-5 w-full" disabled={!time || isPending} onClick={next}>
            {time ? 'Continue' : 'Choose a time'}
          </Button>
          <p className="mt-2.5 text-center text-sm text-muted">You pay the tutor directly. Nothing is charged here.</p>
        </>
      )}

      <Dialog open={step !== 'choose'} onClose={close} title={step === 'done' ? 'Request sent' : `Book with ${tutor.name}`}>
        {step === 'done' ? (
          <div className="text-center">
            <CircleCheck className="mx-auto size-14 text-accent" strokeWidth={1.5} aria-hidden />
            <p className="mt-3 text-lg font-semibold">{time && formatTime(time)}</p>
            <p className="mt-2 text-muted">{tutor.name} will reply to your request. The answer, and how to join, appear under My lessons.</p>
            {tutor.isDemo && demoEnabled && <DemoHint slug={tutor.slug} />}
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              <Button look="outline" onClick={close}>Close</Button>
              <LinkButton href="/dashboard/lessons">Go to My lessons</LinkButton>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="flex flex-col gap-4">
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 rounded-xl bg-surface-secondary p-4">
              <dt className="text-muted">When</dt><dd className="text-right font-semibold">{time && formatTime(time)}</dd>
              <dt className="text-muted">Length</dt><dd className="text-right font-semibold">{type === 'trial' ? '30 minutes' : '60 minutes'}</dd>
              <dt className="text-muted">Price</dt><dd className="text-right font-semibold">{money(lessonPrice(tutor, type))}</dd>
            </dl>
            <FormError>{failure}</FormError>
            <Field label="Phone number" hint={tutor.isDemo ? 'This is a sample tutor, so your number is not saved. Your name and note are visible to other demo visitors.' : 'Shared with the tutor only after they accept.'} error={phoneError}>
              {(props) => <input {...props} type="tel" autoComplete="tel" maxLength={20} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />}
            </Field>
            <Field label="What would you like to work on?" optional>
              {(props) => <textarea {...props} rows={3} maxLength={500} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />}
            </Field>
            <Button type="submit" look="action" busy={busy}>Send request</Button>
          </form>
        )}
      </Dialog>
    </div>
  );
}
