import { LinkButton } from '@/ui/button';
import { PageHeading } from '@/ui/misc';

export const metadata = { title: 'How it works', description: 'How students book lessons and how tutors run their calendar on PickTutor.' };

const guides = [
  {
    title: 'If you want to learn',
    action: ['/tutors', 'Find a tutor'],
    steps: [
      ['Find someone suitable', 'Filter by subject, level, price, day and place. Save the tutors you like.'],
      ['Request a time', 'Choose a free time and tell the tutor what you need. A trial lesson takes 30 minutes, a regular one 60.'],
      ['Get your answer', 'The tutor accepts or declines. After accepting, the meeting link or address appears under My lessons.'],
      ['Leave a review', 'After the lesson you can rate it. Only students who took a lesson can review a tutor.'],
    ],
  },
  {
    title: 'If you want to teach',
    action: ['/dashboard/tutor-profile', 'Create a tutor profile'],
    steps: [
      ['Describe your teaching', 'Add your subjects, levels, price and a short introduction.'],
      ['Set your weekly hours', 'Students can only request times inside these hours. Mark any days off.'],
      ['Get approved', 'We look at each new profile before it is listed.'],
      ['Answer requests', 'Accept the ones that suit you and share how to meet. Students pay you directly.'],
    ],
  },
];

export default function HowItWorksPage() {
  return (
    <div className="page py-12">
      <PageHeading title="How PickTutor works">Real free times, clear prices, and nothing confirmed until both people agree.</PageHeading>
      <div className="grid gap-14 lg:grid-cols-2">
        {guides.map(({ title, action, steps }) => (
          <section key={title}>
            <h2 className="text-2xl font-bold">{title}</h2>
            <ol className="mt-6 space-y-6">
              {steps.map(([name, text], index) => (
                <li key={name} className="grid grid-cols-[2.5rem_1fr] gap-4">
                  <span className="grid size-10 place-items-center rounded-full bg-accent-soft font-display text-lg font-bold text-accent-soft-foreground" aria-hidden>{index + 1}</span>
                  <div><h3 className="text-lg font-bold">{name}</h3><p className="mt-1 text-muted">{text}</p></div>
                </li>
              ))}
            </ol>
            <LinkButton href={action[0]} className="mt-8">{action[1]}</LinkButton>
          </section>
        ))}
      </div>
    </div>
  );
}
