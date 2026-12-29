import { PageHeading } from '@/ui/misc';

export const metadata = { title: 'About', description: 'What MediQueue is and how it was built.' };

export default function AboutPage() {
  return (
    <div className="prose-page mx-auto max-w-3xl px-5 py-12">
      <PageHeading title="About MediQueue">A tutor booking site where the calendar is always right.</PageHeading>
      <h2>Why it exists</h2>
      <p>Arranging a lesson often takes a dozen messages before two people find a time. MediQueue shows when each tutor is really free, lets a student request that exact time, and keeps it reserved while the tutor decides.</p>
      <h2>A demo project</h2>
      <p>This is a portfolio project, not a company. The listed tutors, lessons and reviews are sample data, and the portraits are stock photos of people who have no connection to MediQueue. Please do not rely on it for real lessons.</p>
      <h2>How it is built</h2>
      <p>The site uses Next.js and React. A separate Express API handles search, calendars and bookings, with data in MongoDB. Unique indexes in the database guarantee that two people can never book the same tutor at the same time, even if they press the button together.</p>
    </div>
  );
}
