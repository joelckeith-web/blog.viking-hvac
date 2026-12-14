import type { Metadata } from 'next';
import { QuotePage } from '@/components/landing/quote/QuotePage';
import { DEFAULT_VARIANT } from '@/lib/quote-config';

export const metadata: Metadata = {
  title: { absolute: 'Free HVAC Quote | Viking HVAC' },
  description:
    'Get a free HVAC quote from Viking Heating and Air Conditioning. Answer a few quick questions. Family-owned since 2016.',
  robots: { index: false, follow: false },
};

// Native quote quiz (replaced the Typeform "Viking Lead Funnel" embed).
export default function QuoteLP() {
  return <QuotePage variant={DEFAULT_VARIANT} />;
}
