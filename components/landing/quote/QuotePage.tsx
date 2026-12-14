import { Poppins } from 'next/font/google';
import type { QuoteVariant } from '@/lib/quote-config';
import { SIZE_CHOICES } from '@/lib/quote-quiz';
import { tierForTons } from '@/lib/quote-tiers';
import { QuoteHeader } from './QuoteHeader';
import { QuoteQuiz, type QuizHero } from './QuoteQuiz';
import { ClickTracker } from './tracking';
import { FinancingSection } from './FinancingSection';

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '600', '700', '900'], display: 'swap' });

/** First-screen headline for each landing-page variant (copy deck: "Landing pages"). */
export function heroFor(variant: QuoteVariant): QuizHero {
  if (variant.kind === 'size' && variant.tons) {
    const tier = tierForTons(variant.tons);
    const range = SIZE_CHOICES.find((c) => c.id === variant.tons)?.label ?? '';
    return {
      title: `A new ${variant.tons}-ton system for about $${tier?.monthly}/month`,
      sub: `On approved credit through Synchrony. Typical for homes ${range.replace(/^Up to/, 'up to')}. Two quick questions to see your estimate.`,
    };
  }
  if (variant.kind === 'commercial') {
    return {
      title: 'Heating and cooling for your business',
      sub: 'Expert heating, cooling, and air quality service for commercial properties. Tell us what you need.',
    };
  }
  if (variant.kind === 'residential') {
    return { title: 'Get your free HVAC quote', sub: 'Replacing your home’s system? See an estimated monthly payment in a few quick taps.' };
  }
  return { title: 'Get your free HVAC quote', sub: 'A few quick taps. Replacing your system? See an estimated monthly payment.' };
}

export function QuotePage({ variant }: { variant: QuoteVariant }) {
  return (
    <section className={`${poppins.className} flex flex-1 flex-col bg-[#F4F6FA] text-[#152350]`}>
      <QuoteHeader />
      <ClickTracker />
      {/* Size pages: the financing band shows only while the visitor is on the new-system path. */}
      <QuoteQuiz variant={variant} hero={heroFor(variant)} newSystemFooter={variant.kind === 'size' ? <FinancingSection /> : undefined} />

    </section>
  );
}
