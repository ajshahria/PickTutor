import { Faq } from '@/features/home/faq';
import { PageHeading } from '@/ui/misc';

export const metadata = { title: 'Questions', description: 'Answers about booking, paying, changing lessons and becoming a tutor.' };

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <PageHeading title="Questions and answers" />
      <Faq />
    </div>
  );
}
