'use client';
import { useState } from 'react';
import { api } from '@/lib/api-client';
import { plural } from '@/lib/options';
import { Avatar } from '@/ui/avatar';
import { Button } from '@/ui/button';
import { LocalTime } from '@/ui/local-time';
import { Stars } from '@/ui/rating';

export function Reviews({ tutor, initial }) {
  const [reviews, setReviews] = useState(initial.reviews);
  const [page, setPage] = useState(1);
  const [state, setState] = useState({ busy: false, error: '' });

  if (!initial.total) return <p className="text-muted">No reviews yet. Students can leave one after a lesson.</p>;

  const more = async () => {
    setState({ busy: true, error: '' });
    try {
      const data = await api.public(`/tutors/${tutor.slug}/reviews?page=${page + 1}`);
      setReviews([...reviews, ...data.reviews]);
      setPage(page + 1);
      setState({ busy: false, error: '' });
    } catch (error) {
      setState({ busy: false, error: error.message });
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
        <div>
          <p className="font-display text-5xl font-bold">{tutor.ratingAvg.toFixed(1)}</p>
          <Stars value={Math.round(tutor.ratingAvg)} />
          <p className="text-sm text-muted">{plural(initial.total, 'review')}</p>
        </div>
        <ul className="min-w-56 flex-1 space-y-1">
          {[5, 4, 3, 2, 1].map((stars) => (
            <li key={stars} className="grid grid-cols-[3.5rem_1fr_2rem] items-center gap-3 text-sm">
              <span>{plural(stars, 'star')}</span>
              <span className="h-2 overflow-hidden rounded-full bg-surface-secondary"><span className="block h-full rounded-full bg-star" style={{ width: `${(initial.spread[stars] / initial.total) * 100}%` }} /></span>
              <span className="text-right tabular-nums text-muted">{initial.spread[stars]}</span>
            </li>
          ))}
        </ul>
      </div>
      <ul className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
        {reviews.map((review) => (
          <li key={review.id}>
            <div className="flex items-center gap-3">
              <Avatar name={review.name} size={40} />
              <div>
                <p className="font-semibold">{review.name}</p>
                <p className="flex items-center gap-2 text-sm text-muted"><Stars value={review.rating} /><LocalTime value={review.createdAt} format="date" /></p>
              </div>
            </div>
            <p className="mt-2.5">{review.text}</p>
          </li>
        ))}
      </ul>
      {state.error && <p role="alert" className="mt-4 text-danger">{state.error}</p>}
      {page < initial.pages && <Button look="outline" className="mt-8" busy={state.busy} onClick={more}>Show more reviews</Button>}
    </div>
  );
}
