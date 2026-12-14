/**
 * Native quote quiz (lp.viking-hvac.com/quote): questions, choices and the
 * routing rules shared by the quiz UI, the lead API and the results page.
 * Every user-facing string here is listed in docs/lp-quote-copy-deck.md.
 */
import { QUOTE_TIERS, SYSTEM_CATEGORIES, tierForTons, type QuoteTier } from './quote-tiers';

export type Need = 'new' | 'repair' | 'maintenance' | 'commercial';
export type SystemId = keyof typeof SYSTEM_CATEGORIES | 'not-sure';
/** Tier tons ("2" … "5"), or "over" (over 2,500 sq ft) / "unsure". */
export type SizeId = string;

export interface Choice<T extends string> {
  id: T;
  label: string;
  hint?: string;
}

export const NEED_QUESTION = 'What can we help you with?';
export const NEED_CHOICES: Choice<Need>[] = [
  { id: 'new', label: 'New system or replacement', hint: 'See an estimated monthly payment' },
  { id: 'repair', label: 'Repair', hint: 'Something isn’t working right' },
  { id: 'maintenance', label: 'Maintenance or tune-up' },
  { id: 'commercial', label: 'Commercial property', hint: 'Any service for a business' },
];

export const SYSTEM_QUESTION = 'How do you heat and cool your home?';
export const SYSTEM_CHOICES: Choice<SystemId>[] = [
  { id: 'heat-pump-system', label: SYSTEM_CATEGORIES['heat-pump-system'].label, hint: 'Split system: one unit outside, one inside' },
  { id: 'gas-furnace-ac', label: SYSTEM_CATEGORIES['gas-furnace-ac'].label, hint: 'Furnace inside, AC unit outside' },
  { id: 'gas-package', label: SYSTEM_CATEGORIES['gas-package'].label, hint: 'One all-in-one unit with gas heat' },
  { id: 'heat-pump-package', label: SYSTEM_CATEGORIES['heat-pump-package'].label, hint: 'One all-in-one electric unit' },
  { id: 'not-sure', label: 'Not sure' },
];

export const SIZE_QUESTION = 'About how big is your home?';
export const SIZE_HELPER = 'An estimate is fine. This helps us size your system correctly.';

function sqftRange(i: number): string {
  const fmt = (n: number) => n.toLocaleString('en-US');
  const tier = QUOTE_TIERS[i];
  if (i === 0) return `Up to ${fmt(tier.maxSqft)} sq ft`;
  return `${fmt(QUOTE_TIERS[i - 1].maxSqft + 1)} – ${fmt(tier.maxSqft)} sq ft`;
}

export const SIZE_CHOICES: Choice<SizeId>[] = [
  ...QUOTE_TIERS.map((t, i) => ({ id: t.tons, label: sqftRange(i) })),
  { id: 'over', label: 'Over 2,500 sq ft' },
  { id: 'unsure', label: 'Not sure' },
];

export const CONTACT_QUESTION = 'Last step: where can we reach you?';
export const CONTACT_SUB_PRICE = 'Your estimate is on the next screen.';
export const CONTACT_SUB_OTHER = 'A Viking specialist will reach out about your request.';
export const SUBMIT_PRICE = 'See my estimate';
export const SUBMIT_OTHER = 'Send my request';

/**
 * Shown right above the submit button. Text-message lines follow section 8
 * of viking-hvac.com/terms-and-conditions/ (checked 2026-12-14).
 */
export function consentText(buttonLabel: string): string {
  return `By tapping “${buttonLabel}”, you agree that Viking Heating and Air Conditioning may call and text you at the number you entered about your request, including with automated technology. Consent is not a condition of purchase. Message frequency varies. Message and data rates may apply. Reply STOP to unsubscribe or HELP for help.`;
}

export const TERMS_URL = 'https://viking-hvac.com/terms-and-conditions/';
export const PRIVACY_URL = 'https://viking-hvac.com/privacy/';

export const NEEDS: Need[] = NEED_CHOICES.map((c) => c.id);
export const SYSTEM_IDS: string[] = SYSTEM_CHOICES.map((c) => c.id);
export const SIZE_IDS: string[] = SIZE_CHOICES.map((c) => c.id);

/** The price tier this answer set gets, or null (repair, commercial, over 2,500, not sure). */
export function priceTier(need: Need | undefined, size: SizeId | undefined): QuoteTier | null {
  if (need !== 'new') return null;
  return tierForTons(size);
}

export function labelFor<T extends string>(choices: Choice<T>[], id: string | undefined): string {
  return choices.find((c) => c.id === id)?.label ?? '';
}
