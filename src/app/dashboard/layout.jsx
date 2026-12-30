import { DashboardNav } from '@/features/nav/dashboard-nav';
import { requireSession } from '@/lib/api-server';

export default async function DashboardLayout({ children }) {
  await requireSession('/dashboard/lessons');
  return (
    <div className="page grid gap-8 py-8 lg:grid-cols-[14rem_1fr] lg:gap-12 lg:py-12">
      <div className="min-w-0"><DashboardNav /></div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
