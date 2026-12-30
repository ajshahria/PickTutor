'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import { api } from '@/lib/api-client';
import { Avatar } from '@/ui/avatar';
import { Button } from '@/ui/button';
import { Badge, Card } from '@/ui/misc';

const labels = { pending: ['Waiting', 'warning'], verified: ['Listed', 'accent'], rejected: ['Not approved', 'danger'] };

export function ApprovalList({ tutors }) {
  const router = useRouter();
  const [busy, setBusy] = useState(null);

  const decide = async (tutor, status) => {
    setBusy(`${tutor.id}-${status}`);
    try {
      await api.patch(`/admin/tutors/${tutor.id}/status`, { status });
      toast.success(status === 'verified' ? `${tutor.name} is now listed.` : `${tutor.name} is not listed.`);
      router.refresh();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(null);
    }
  };

  return (
    <ul className="grid gap-4">
      {tutors.map((tutor) => {
        const [label, tone] = labels[tutor.status];
        return (
          <Card as="li" key={tutor.id} className="p-5">
            <div className="flex gap-4">
              <Avatar src={tutor.photo} name={tutor.name} size={64} className="rounded-xl" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2"><h2 className="text-lg font-bold">{tutor.name}</h2><Badge tone={tone}>{label}</Badge></div>
                <p className="text-muted">{tutor.subjects.join(', ')} · ${tutor.hourlyRate}/hour · {tutor.city}</p>
                <p className="mt-2 font-semibold">{tutor.headline}</p>
                <p className="mt-1 whitespace-pre-line break-words text-muted">{tutor.bio}</p>
                {tutor.videoUrl && <a href={tutor.videoUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-semibold text-accent underline underline-offset-4">Watch the video</a>}
                <div className="mt-4 flex gap-2">
                  {tutor.status !== 'verified' && <Button size="sm" busy={busy === `${tutor.id}-verified`} disabled={Boolean(busy)} onClick={() => decide(tutor, 'verified')}>Approve</Button>}
                  {tutor.status !== 'rejected' && <Button size="sm" look="outline" busy={busy === `${tutor.id}-rejected`} disabled={Boolean(busy)} onClick={() => decide(tutor, 'rejected')}>{tutor.status === 'verified' ? 'Remove from list' : 'Do not approve'}</Button>}
                </div>
              </div>
            </div>
          </Card>
        );
      })}
    </ul>
  );
}
