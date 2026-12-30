import { Faq } from '@/features/home/faq';
import { PageBand } from '@/ui/misc';

export const metadata = { title: 'Questions', description: 'Answers about booking, paying, changing lessons and becoming a tutor.' };

export default function FaqPage() {
  return (
    <>
      <PageBand title="Questions and answers" />
      <div className="page py-14 sm:py-20"><div className="max-w-3xl"><Faq /></div></div>
    </>
  );
}
