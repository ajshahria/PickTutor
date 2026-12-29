import { ChevronDown } from 'lucide-react';

export const questions = [
  ['How do I pay for a lesson?', 'You pay your tutor directly, in the way you agree together. MediQueue shows each price up front and never asks for card details.'],
  ['What is a trial lesson?', 'A 30-minute first meeting to see whether you work well together. Many tutors offer it for free. You can take one trial with each tutor.'],
  ['When is my lesson confirmed?', 'After you send a request, the tutor accepts or declines it. Once accepted, the meeting link or address appears under My lessons.'],
  ['Can I change or cancel a lesson?', 'Yes. A request can be changed or cancelled at any time. A confirmed lesson can be moved or cancelled up to 12 hours before it starts.'],
  ['Which time zone are the times in?', 'Yours. Tutors enter their hours in their own time zone and every student sees them converted automatically.'],
  ['Who can see my phone number?', 'Only the tutor you book, and only after they accept your request. It never appears publicly.'],
  ['How do I become a tutor?', 'Create an account, choose Become a tutor and fill in your profile and weekly hours. We look at each profile before it is listed.'],
];

export const Faq = ({ items = questions }) => (
  <div className="divide-y divide-separator border-y border-separator">
    {items.map(([question, answer]) => (
      <details key={question} className="group">
        <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
          {question}
          <ChevronDown className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden />
        </summary>
        <p className="max-w-prose pb-5 text-muted">{answer}</p>
      </details>
    ))}
  </div>
);
