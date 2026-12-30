'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import { useAccount } from '@/features/account/account-context';
import { api } from '@/lib/api-client';
import { cx } from '@/lib/cx';
import { LEVELS, MODES, SUBJECTS } from '@/lib/options';
import { Avatar } from '@/ui/avatar';
import { Button } from '@/ui/button';
import { Chips, Field, FormError } from '@/ui/form';
import { AvailabilityForm } from './availability-form';

const STEPS = ['About you', 'Teaching', 'Price', 'Weekly hours'];

const toForm = (tutor, user) => ({
  name: tutor?.name || user.name || '',
  photo: tutor?.photo || user.image || '',
  headline: tutor?.headline || '',
  bio: tutor?.bio || '',
  videoUrl: tutor?.videoUrl || '',
  subjects: tutor?.subjects || [],
  levels: tutor?.levels || [],
  languages: (tutor?.languages || ['English']).join(', '),
  mode: tutor?.mode || 'online',
  city: tutor?.city || '',
  hourlyRate: String(tutor?.hourlyRate || ''),
  trialEnabled: tutor?.trial.enabled ?? true,
  trialPrice: String(tutor?.trial.price ?? 0),
});

const splitLanguages = (text) => text.split(',').map((part) => part.trim()).filter(Boolean);
const isWhole = (text, min, max) => /^\d+$/.test(text) && Number(text) >= min && Number(text) <= max;
const isHttps = (text) => /^https:\/\/\S+\.\S+/.test(text);

/** Problems per step, keyed by field. Same limits as the API. */
const checks = [
  (v) => ({
    ...(v.name.trim().length < 2 && { name: 'Enter your name.' }),
    ...(v.photo && !isHttps(v.photo.trim()) && { photo: 'Use a link that starts with https://' }),
    ...(v.headline.trim().length < 10 && { headline: 'Write at least 10 characters.' }),
    ...(v.bio.trim().length < 80 && { bio: `Write at least 80 characters. You have ${v.bio.trim().length}.` }),
    ...(v.videoUrl && !/^https:\/\/(www\.youtube\.com\/watch\?v=|youtu\.be\/)[\w-]{11}/.test(v.videoUrl.trim()) && { videoUrl: 'Use a YouTube link.' }),
  }),
  (v) => ({
    ...(!v.subjects.length && { subjects: 'Choose at least one subject.' }),
    ...(v.subjects.length > 4 && { subjects: 'Choose up to four subjects.' }),
    ...(!v.levels.length && { levels: 'Choose at least one level.' }),
    ...((!splitLanguages(v.languages).length || splitLanguages(v.languages).length > 6 || splitLanguages(v.languages).some((l) => l.length < 2)) && { languages: 'Enter one to six languages, separated by commas.' }),
    ...(v.city.trim().length < 2 && { city: 'Enter your city.' }),
  }),
  (v) => ({
    ...(!isWhole(v.hourlyRate, 1, 500) && { hourlyRate: 'Enter a whole number from 1 to 500.' }),
    ...(v.trialEnabled && !isWhole(v.trialPrice, 0, 100) && { trialPrice: 'Enter a whole number from 0 to 100.' }),
  }),
];

const toBody = (v) => ({
  name: v.name, photo: v.photo.trim() || null, headline: v.headline, bio: v.bio, videoUrl: v.videoUrl.trim() || null,
  subjects: v.subjects, levels: v.levels, languages: splitLanguages(v.languages), mode: v.mode, city: v.city,
  hourlyRate: Number(v.hourlyRate), trial: { enabled: v.trialEnabled, price: v.trialEnabled ? Number(v.trialPrice) : 0 },
});

/** New tutors go step by step. Existing tutors see everything on one page. */
export function ProfileForm({ tutor: saved, user }) {
  const router = useRouter();
  const { refresh } = useAccount();
  const [isNew] = useState(!saved);
  const [tutor, setTutor] = useState(saved);
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(() => toForm(saved, user));
  const [errors, setErrors] = useState({});
  const [failure, setFailure] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (key) => (value) => setValues((current) => ({ ...current, [key]: value }));
  const input = (key) => ({ value: values[key], onChange: (event) => set(key)(event.target.value) });
  const shows = (index) => !isNew || step === index;

  const submit = async (event) => {
    event.preventDefault();
    const found = isNew ? checks[step](values) : Object.assign({}, ...checks.map((check) => check(values)));
    setErrors(found);
    setFailure('');
    if (Object.keys(found).length) {
      if (!isNew) setFailure('Some details need attention. See the messages above.');
      return;
    }
    if (isNew && step < 2) return setStep(step + 1);
    setBusy(true);
    try {
      const data = await api.put('/me/tutor', toBody(values));
      setTutor(data.tutor);
      refresh();
      if (isNew) setStep(3);
      else { toast.success('Your profile is saved.'); router.refresh(); }
    } catch (error) {
      setFailure(error.message);
    } finally {
      setBusy(false);
    }
  };

  const chipError = (key) => errors[key] && <p role="alert" className="mt-1.5 text-sm font-medium text-danger">{errors[key]}</p>;

  return (
    <div className="max-w-2xl">
      {isNew && (
        <ol className="mb-8 grid grid-cols-4 gap-2" aria-label="Steps">
          {STEPS.map((name, index) => (
            <li key={name} aria-current={index === step ? 'step' : undefined} className={cx('border-t-4 pt-2 text-sm', index <= step ? 'border-accent' : 'border-border text-muted', index === step && 'font-semibold')}>{name}</li>
          ))}
        </ol>
      )}

      {isNew && step === 3 ? (
        <AvailabilityForm tutor={tutor} isNew onSaved={() => router.push('/dashboard/teaching')} />
      ) : (
        <form onSubmit={submit} noValidate className="flex flex-col gap-6">
          {shows(0) && (
            <>
              <Field label="Name students will see" error={errors.name}>{(props) => <input {...props} {...input('name')} maxLength={60} />}</Field>
              <div className="flex items-end gap-4">
                <Avatar src={isHttps(values.photo.trim()) ? values.photo.trim() : null} name={values.name} size={72} className="rounded-xl" />
                <Field label="Photo link" optional error={errors.photo} className="flex-1">{(props) => <input {...props} {...input('photo')} type="url" maxLength={500} placeholder="https://" />}</Field>
              </div>
              <Field label="Headline" hint="One sentence about what you teach and to whom." error={errors.headline}>{(props) => <input {...props} {...input('headline')} maxLength={100} />}</Field>
              <Field label="About you" hint="Your experience, and what a lesson with you is like." error={errors.bio}>{(props) => <textarea {...props} {...input('bio')} rows={7} maxLength={2000} />}</Field>
              <Field label="Introduction video" hint="A YouTube link." optional error={errors.videoUrl}>{(props) => <input {...props} {...input('videoUrl')} type="url" maxLength={200} />}</Field>
            </>
          )}
          {shows(1) && (
            <>
              <div><Chips legend="Subjects" hint="Choose up to four." options={SUBJECTS} multiple value={values.subjects} onChange={set('subjects')} />{chipError('subjects')}</div>
              <div><Chips legend="Levels" options={LEVELS} multiple value={values.levels} onChange={set('levels')} />{chipError('levels')}</div>
              <Chips legend="Where do you teach?" options={MODES} value={values.mode} onChange={set('mode')} />
              <Field label="City" error={errors.city}>{(props) => <input {...props} {...input('city')} maxLength={60} />}</Field>
              <Field label="Languages" hint="Separate them with commas." error={errors.languages}>{(props) => <input {...props} {...input('languages')} maxLength={190} />}</Field>
            </>
          )}
          {shows(2) && (
            <>
              <Field label="Price for 60 minutes, in US dollars" error={errors.hourlyRate}>{(props) => <input {...props} {...input('hourlyRate')} inputMode="numeric" maxLength={3} className="field max-w-40" />}</Field>
              <label className="flex min-h-11 items-center gap-3 font-semibold">
                <input type="checkbox" className="size-5 accent-(--accent)" checked={values.trialEnabled} onChange={(event) => set('trialEnabled')(event.target.checked)} />
                Offer a 30-minute trial lesson
              </label>
              {values.trialEnabled && <Field label="Trial price, in US dollars" hint="Enter 0 for a free trial." error={errors.trialPrice}>{(props) => <input {...props} {...input('trialPrice')} inputMode="numeric" maxLength={3} className="field max-w-40" />}</Field>}
            </>
          )}
          <FormError>{failure}</FormError>
          <div className="flex gap-2">
            {isNew && step > 0 && <Button look="outline" onClick={() => { setErrors({}); setStep(step - 1); }}>Back</Button>}
            <Button type="submit" busy={busy}>{isNew ? 'Continue' : 'Save profile'}</Button>
          </div>
        </form>
      )}
    </div>
  );
}
