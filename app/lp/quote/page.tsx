import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import { QuoteHeader } from '@/components/landing/quote/QuoteHeader';
import { QuoteQuiz } from '@/components/landing/quote/QuoteQuiz';

export const metadata: Metadata = {
  title: 'Free HVAC Quote | Viking HVAC',
  description:
    'Get a free HVAC quote from Viking Heating and Air Conditioning. Answer a few quick questions. Family-owned since 2016.',
  robots: { index: false, follow: false },
};

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '600', '700', '900'], display: 'swap' });

// Native quote quiz (replaced the Typeform "Viking Lead Funnel" embed).
export default function QuoteLP() {
  return (
    <section className={`${poppins.className} flex flex-1 flex-col bg-[#F4F6FA] text-[#152350]`}>
      <QuoteHeader />
      <QuoteQuiz />
    </section>
  );
}
