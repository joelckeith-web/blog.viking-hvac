import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { QuotePage } from '@/components/landing/quote/QuotePage';
import { QUOTE_VARIANTS } from '@/lib/quote-config';

// Ad landing pages: /quote/2-ton … /quote/5-ton, /quote/residential, /quote/commercial.
// Rendered per request like the other LPs: the root layout picks the LP chrome
// from the request host / preview header. Unknown slugs 404.
export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ variant: string }> }): Promise<Metadata> {
  const { variant: id } = await params;
  const v = QUOTE_VARIANTS[id];
  const title =
    v?.kind === 'size'
      ? `New ${v.tons}-Ton System Estimate | Viking HVAC`
      : v?.kind === 'commercial'
        ? 'Commercial HVAC Quote | Viking HVAC'
        : 'Free HVAC Quote | Viking HVAC';
  return { title: { absolute: title }, robots: { index: false, follow: false } };
}

export default async function QuoteVariantLP({ params }: { params: Promise<{ variant: string }> }) {
  const { variant: id } = await params;
  const variant = QUOTE_VARIANTS[id];
  if (!variant) notFound();
  return <QuotePage variant={variant} />;
}
