import { PageHeading } from '@/ui/misc';

export const metadata = { title: 'Terms', description: 'The rules for using the MediQueue demo.' };

const sections = [
  ['A demonstration service', 'MediQueue is a portfolio project. It is offered free of charge, without any promise that it will be available, complete or suitable for real lessons.'],
  ['Your account', 'Use accurate details, keep your password private and do not use someone else’s account. The shared demo accounts are open to everyone, so never enter personal information there.'],
  ['Lessons and payment', 'Lessons and payments are arranged directly between student and tutor. MediQueue does not take payments, employ tutors or take part in the agreement between them.'],
  ['Changes and cancellations', 'Students can change or cancel a confirmed lesson up to 12 hours before it starts. Tutors can cancel before the start and must give a reason.'],
  ['Acceptable use', 'Do not publish false, harmful or offensive content, and do not try to disrupt the service or access other people’s data. Profiles and accounts that do so may be removed.'],
];

export default function TermsPage() {
  return (
    <div className="prose-page mx-auto max-w-3xl px-5 py-12">
      <PageHeading title="Terms of use" />
      {sections.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
    </div>
  );
}
