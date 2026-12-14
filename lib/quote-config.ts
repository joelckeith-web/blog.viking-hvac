/**
 * Quote funnel settings and landing-page variants (lp.viking-hvac.com/quote/*).
 */
import { QUOTE_TIERS } from './quote-tiers';

/**
 * "Our office will reach out in a few moments." on the results page.
 * OFF until Viking confirms they call new quote leads within about a minute.
 */
export const SHOW_OFFICE_CALLBACK_NOTE = false;
export const OFFICE_CALLBACK_NOTE = 'Our office will reach out in a few moments.';

/**
 * Online checkout for the maintenance plan. OFF: no payment is built yet.
 * The results page keeps a marked slot (MaintenanceCheckoutSlot) for it.
 */
export const MAINTENANCE_CHECKOUT_ENABLED = false;

/** Synchrony application link used on viking-hvac.com/financing/ (checked 2026-12-14). */
export const SYNCHRONY_APPLY_URL = 'https://www.synchrony.com/mmc/S6230864807';
export const VIKING_FINANCING_URL = 'https://viking-hvac.com/financing/';

export type VariantKind = 'default' | 'size' | 'residential' | 'commercial';

export interface QuoteVariant {
  /** Sent as lp_variant in tracking and the lead email. */
  id: string;
  kind: VariantKind;
  /** Size pages: tier tons ("2" … "5"), preselected so the quiz skips the size question. */
  tons?: string;
}

const SIZE_SLUG = (tons: string) => `${tons.replace('.', '-')}-ton`;

/** Ad landing pages under /quote/<slug>. */
export const QUOTE_VARIANTS: Record<string, QuoteVariant> = {
  ...Object.fromEntries(
    QUOTE_TIERS.map((t) => [SIZE_SLUG(t.tons), { id: SIZE_SLUG(t.tons), kind: 'size' as const, tons: t.tons }])
  ),
  residential: { id: 'residential', kind: 'residential' },
  commercial: { id: 'commercial', kind: 'commercial' },
};

export const DEFAULT_VARIANT: QuoteVariant = { id: 'quote', kind: 'default' };

export function variantFor(id: string | undefined): QuoteVariant {
  if (!id) return DEFAULT_VARIANT;
  return QUOTE_VARIANTS[id] ?? DEFAULT_VARIANT;
}
