import { Skeleton } from '@/ui/misc';

export default function Loading() {
  return (
    <div role="status" aria-label="Loading">
      <Skeleton className="h-10 w-56" />
      <div className="mt-8 grid gap-3"><Skeleton className="h-36" /><Skeleton className="h-36" /></div>
    </div>
  );
}
