/**
 * Good / better / best system options for the quote results page.
 *
 * Data shape (fill in when Mike sends the G/B/B matrix):
 *   QUOTE_OPTIONS[systemSlug][tons] = [good, better, best]
 *   systemSlug: 'heat-pump-system' | 'gas-furnace-ac' | 'gas-package' | 'heat-pump-package' | 'any'
 *               ('any' is used when the visitor picked "Not sure" or no type-specific row exists)
 *   tons:       '2' | '2.5' | '3' | '3.5' | '4' | '5'
 *
 * Each option needs a real monthly payment from Viking. Everything else is
 * optional and only renders when present (no placeholders). Until a size has
 * exactly three options, the results page shows the single approximate
 * monthly price from QUOTE_TIERS (lib/quote-tiers.ts), as before.
 */
import { tierForTons } from './quote-tiers';

export type OptionLevel = 'good' | 'better' | 'best';

export interface QuoteOption {
  level: OptionLevel;
  /** Brand, e.g. "Trane". */
  brand?: string;
  /** Model or series name. */
  model?: string;
  /** Efficiency rating as shown, e.g. "16 SEER2". */
  efficiency?: string;
  /** Product photo under /public, e.g. "/lp/quote/systems/....webp". */
  image?: string;
  /** Installed price in USD, if Viking wants it shown. */
  totalPrice?: number;
  /** Approximate monthly payment in USD on approved credit. Required. */
  monthly: number;
}

export const QUOTE_OPTIONS: Record<string, Record<string, QuoteOption[]>> = {
  // No G/B/B data from Viking yet (2026-12-14).
};

export interface EstimateDisplay {
  tons: string;
  maxSqft: number;
  /** One option = single estimate (today); three = good/better/best. */
  options: QuoteOption[];
}

export function estimateFor(systemSlug: string | undefined, tons: string | undefined): EstimateDisplay | null {
  const tier = tierForTons(tons);
  if (!tier) return null;
  const rows = QUOTE_OPTIONS[systemSlug ?? 'any']?.[tier.tons] ?? QUOTE_OPTIONS.any?.[tier.tons];
  if (rows && rows.length === 3) {
    return { tons: tier.tons, maxSqft: tier.maxSqft, options: rows };
  }
  return { tons: tier.tons, maxSqft: tier.maxSqft, options: [{ level: 'good', monthly: tier.monthly }] };
}
