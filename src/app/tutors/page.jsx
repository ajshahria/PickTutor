import { Suspense } from 'react';
import { SearchX } from 'lucide-react';
import { Filters } from '@/features/tutors/filters';
import { readFilters, toQuery } from '@/features/tutors/search-params';
import { TutorCard } from '@/features/tutors/tutor-card';
import { publicApi } from '@/lib/api-server';
import { plural } from '@/lib/options';
import { LinkButton } from '@/ui/button';
import { EmptyState, Skeleton } from '@/ui/misc';

export async function generateMetadata({ searchParams }) {
  const { subject } = readFilters(await searchParams);
  return {
    title: subject ? `${subject} tutors` : 'Find a tutor',
    description: `Compare ${subject ? `${subject} ` : ''}tutors by price, rating and real free times, then book a lesson.`,
  };
}

async function Count({ results }) {
  const { total } = await results;
  return total > 0 && plural(total, 'tutor');
}

async function Results({ filters, results }) {
  const { tutors, page, pages } = await results;
  if (!tutors.length) {
    return (
      <EmptyState icon={SearchX} title="No tutors match these filters" action={<LinkButton look="outline" href="/tutors">Clear all filters</LinkButton>}>
        Try another day or a higher price, or remove one of the filters.
      </EmptyState>
    );
  }
  const pageLink = (number) => `/tutors${toQuery({ ...filters, page: number > 1 ? String(number) : '' })}`;
  return (
    <>
      <div className="grid gap-4">{tutors.map((tutor) => <TutorCard key={tutor.id} tutor={tutor} />)}</div>
      {pages > 1 && (
        <nav aria-label="Pages" className="mt-8 flex items-center justify-center gap-4">
          {page > 1 && <LinkButton look="outline" href={pageLink(page - 1)}>Previous</LinkButton>}
          <span className="text-muted">Page {page} of {pages}</span>
          {page < pages && <LinkButton look="outline" href={pageLink(page + 1)}>Next</LinkButton>}
        </nav>
      )}
    </>
  );
}

const Loading = () => <div className="grid gap-4" role="status" aria-label="Loading tutors">{[1, 2, 3].map((n) => <Skeleton key={n} className="h-48" />)}</div>;

export default async function TutorsPage({ searchParams }) {
  const filters = readFilters(await searchParams);
  const results = publicApi(`/tutors${toQuery(filters)}`);
  return (
    <div className="page py-10">
      <h1 className="mb-6 text-3xl font-bold sm:text-4xl">{filters.subject ? `${filters.subject} tutors` : 'Find your tutor'}</h1>
      <Filters filters={filters} count={<Suspense key={toQuery(filters)}><Count results={results} /></Suspense>} />
      <div className="mt-4">
        <Suspense key={toQuery(filters)} fallback={<Loading />}><Results filters={filters} results={results} /></Suspense>
      </div>
    </div>
  );
}
