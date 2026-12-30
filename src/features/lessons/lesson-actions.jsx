'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Star } from 'lucide-react';
import { toast } from 'react-toastify';
import { SlotPicker } from '@/features/booking/slot-picker';
import { api } from '@/lib/api-client';
import { cx } from '@/lib/cx';
import { Button } from '@/ui/button';
import { Dialog } from '@/ui/dialog';
import { Field, FormError } from '@/ui/form';

const FORMS = {
  accept: { button: 'Accept', look: 'solid', title: 'Accept this lesson', submit: 'Accept lesson', done: 'Lesson accepted. The student can see how to join.' },
  decline: { button: 'Decline', look: 'outline', title: 'Decline this request', submit: 'Decline request', done: 'Request declined.' },
  reschedule: { button: 'Change time', look: 'outline', title: 'Choose a new time', submit: 'Ask for this time', done: 'New time sent to the tutor.' },
  cancel: { button: 'Cancel', look: 'ghost', title: 'Cancel this lesson?', submit: 'Cancel lesson', done: 'Lesson cancelled.' },
  review: { button: 'Leave a review', look: 'solid', title: 'How was your lesson?', submit: 'Post review', done: 'Thank you. Your review is now public.' },
};
const START = { meetingInfo: '', reason: '', startAt: null, rating: 0, text: '' };

function validate(action, values, role) {
  if (action === 'accept' && values.meetingInfo.trim().length < 3) return 'Add a meeting link or an address, so the student knows where to go.';
  if (action === 'cancel' && role === 'tutor' && values.reason.trim().length < 3) return 'Please tell the student why.';
  if (action === 'reschedule' && !values.startAt) return 'Choose a new time first.';
  if (action === 'review' && !values.rating) return 'Choose a number of stars.';
  if (action === 'review' && values.text.trim().length < 10) return 'Write at least 10 characters.';
  return '';
}

const bodies = {
  accept: ({ meetingInfo }) => ({ meetingInfo }),
  decline: ({ reason }) => ({ reason }),
  cancel: ({ reason }) => ({ reason }),
  reschedule: ({ startAt }) => ({ startAt }),
  review: ({ rating, text }) => ({ rating, text }),
};

const StarInput = ({ value, onChange }) => (
  <fieldset>
    <legend className="font-semibold">Rating</legend>
    <div className="mt-1 flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <label key={star} className="grid size-12 cursor-pointer place-items-center rounded-lg has-focus-visible:outline-2 has-focus-visible:outline-focus">
          <input type="radio" name="rating" value={star} checked={value === star} onChange={() => onChange(star)} className="sr-only" />
          <Star className={cx('size-8', star <= value ? 'fill-star text-star' : 'text-control')} aria-hidden />
          <span className="sr-only">{star} {star === 1 ? 'star' : 'stars'}</span>
        </label>
      ))}
    </div>
  </fieldset>
);

export function LessonActions({ lesson, role }) {
  const router = useRouter();
  const [action, setAction] = useState(null);
  const [values, setValues] = useState(START);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const form = FORMS[action];
  const set = (key) => (value) => setValues((current) => ({ ...current, [key]: value }));
  const open = (next) => { setAction(next); setValues(START); setError(''); };

  const submit = async (event) => {
    event.preventDefault();
    const problem = validate(action, values, role);
    setError(problem);
    if (problem) return;
    setBusy(true);
    try {
      await api.post(`/lessons/${lesson.id}/${action}`, bodies[action](values));
      setAction(null);
      toast.success(form.done);
      router.refresh();
    } catch (failure) {
      setError(failure.message);
      if (action === 'reschedule') { set('startAt')(null); setReloadKey((key) => key + 1); }
      if (failure.code === 'changed' || failure.code === 'not_possible') router.refresh();
    } finally {
      setBusy(false);
    }
  };

  const reasonHint = role === 'tutor' ? 'The student will see this.' : 'The tutor will see this.';
  const reasonOptional = !(action === 'cancel' && role === 'tutor');

  return (
    <div className="flex flex-wrap gap-2">
      {lesson.actions.map((name) => <Button key={name} size="sm" look={FORMS[name].look} onClick={() => open(name)}>{FORMS[name].button}</Button>)}
      <Dialog open={Boolean(action)} onClose={() => setAction(null)} title={form?.title}>
        {form && (
          <form onSubmit={submit} noValidate className="flex flex-col gap-4">
            {action === 'accept' && (
              <Field label="Meeting link or address" hint="For example a Google Meet or Zoom link.">
                {(props) => <input {...props} maxLength={300} value={values.meetingInfo} onChange={(e) => set('meetingInfo')(e.target.value)} />}
              </Field>
            )}
            {(action === 'decline' || action === 'cancel') && (
              <Field label="Reason" hint={reasonHint} optional={reasonOptional}>
                {(props) => <textarea {...props} rows={3} maxLength={300} value={values.reason} onChange={(e) => set('reason')(e.target.value)} />}
              </Field>
            )}
            {action === 'reschedule' && (
              <>
                {lesson.status === 'confirmed' && <p className="text-muted">The tutor needs to accept the new time. Your current time is given up when you send this.</p>}
                <SlotPicker slug={lesson.tutor.slug} type={lesson.type} value={values.startAt} onChange={set('startAt')} reloadKey={reloadKey} />
              </>
            )}
            {action === 'review' && (
              <>
                <StarInput value={values.rating} onChange={set('rating')} />
                <Field label="Your review" hint="It appears publicly with your name.">
                  {(props) => <textarea {...props} rows={4} maxLength={800} value={values.text} onChange={(e) => set('text')(e.target.value)} />}
                </Field>
              </>
            )}
            <FormError>{error}</FormError>
            <div className="flex justify-end gap-2">
              <Button look="ghost" onClick={() => setAction(null)}>{action === 'cancel' ? 'Keep lesson' : 'Back'}</Button>
              <Button type="submit" look={action === 'cancel' ? 'danger' : 'solid'} busy={busy}>{form.submit}</Button>
            </div>
          </form>
        )}
      </Dialog>
    </div>
  );
}
