/**
 * Native quote quiz (lp.viking-hvac.com/quote): questions, choices and the
 * routing rules shared by the quiz UI, the lead API and the results page.
 * Every user-facing string here is listed in docs/lp-quote-copy-deck.md.
 */
import { QUOTE_TIERS, SYSTEM_CATEGORIES, tierForTons, type QuoteTier } from './quote-tiers';

export type Need = 'new' | 'repair' | 'maintenance' | 'commercial';
export type Property = 'residential' | 'commercial';
export type SystemId = keyof typeof SYSTEM_CATEGORIES | 'not-sure';
/** Tier tons ("2" … "5"), or "over" (over 2,500 sq ft) / "unsure". */
export type SizeId = string;

export interface Choice<T extends string> {
  id: T;
  label: string;
  hint?: string;
  /** Picture choice (system types): image path under /public. */
  image?: string;
  imageAlt?: string;
}

export const NEED_QUESTION = 'What can we help you with?';
export const NEED_CHOICES: Choice<Need>[] = [
  { id: 'new', label: 'New system or replacement', hint: 'See an estimated monthly payment' },
  { id: 'repair', label: 'Repair', hint: 'Something isn’t working right' },
  { id: 'maintenance', label: 'Maintenance or tune-up' },
  { id: 'commercial', label: 'Commercial property', hint: 'Service for your business' },
];

/** Commercial landing page, step 1 (property is already commercial). */
export const BIZ_NEED_QUESTION = 'What does your business need?';
export const BIZ_NEED_CHOICES: Choice<Need>[] = [
  { id: 'new', label: 'New system or replacement' },
  { id: 'repair', label: 'Repair' },
  { id: 'maintenance', label: 'Maintenance or tune-up' },
];

/** Repair: call now or request service, two equal buttons. */
export const REPAIR_QUESTION = 'How would you like to get help?';
export const REPAIR_SUB = 'Call us now, or send a request and we’ll reach out.';
export const REPAIR_REQUEST_LABEL = 'Request service';

export const PROPERTY_QUESTION = 'Is this for a home or a business?';
export const PROPERTY_CHOICES: Choice<Property>[] = [
  { id: 'residential', label: 'Home (residential)' },
  { id: 'commercial', label: 'Business (commercial)' },
];

export const CITY_QUESTION = 'What city is the property in?';
export const CITY_PLACEHOLDER = 'Choose your city';
export const CITY_CONTINUE = 'Continue';

export const SYSTEM_QUESTION = 'How do you heat and cool your home?';
export const SYSTEM_CHOICES: Choice<SystemId>[] = [
  // Manufacturer product photos; sources in docs/lp-quote-copy-deck.md.
  {
    id: 'heat-pump-system',
    label: SYSTEM_CATEGORIES['heat-pump-system'].label,
    image: '/lp/quote/systems/heat-pump-system.webp',
    imageAlt: 'Mitsubishi Electric heat pump outdoor unit beside a home',
  },
  {
    id: 'gas-furnace-ac',
    label: SYSTEM_CATEGORIES['gas-furnace-ac'].label,
    image: '/lp/quote/systems/gas-furnace-ac.webp',
    imageAlt: 'Trane gas furnace and Trane outdoor AC unit',
  },
  {
    id: 'gas-package',
    label: SYSTEM_CATEGORIES['gas-package'].label,
    image: '/lp/quote/systems/gas-package.webp',
    imageAlt: 'Trane gas/electric packaged unit',
  },
  {
    id: 'heat-pump-package',
    label: SYSTEM_CATEGORIES['heat-pump-package'].label,
    image: '/lp/quote/systems/heat-pump-package.webp',
    imageAlt: 'Day & Night packaged heat pump',
  },
  { id: 'not-sure', label: 'Not sure' },
];

export const SIZE_QUESTION = 'About how big is your home?';
export const SIZE_HELPER = 'An estimate is fine. This helps us size your system correctly.';
export const SIZE_HELPER_MAINTENANCE = 'An estimate is fine.';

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

export type ContactKind = 'priced' | 'new' | 'repair' | 'maintenance' | 'commercial';

export const CONTACT_COPY: Record<ContactKind, { question: string; sub: string; submit: string }> = {
  priced: { question: 'Your estimate is ready. Where can we reach you?', sub: 'See it on the next screen.', submit: 'See my estimate' },
  new: { question: 'Almost done. Where can we reach you?', sub: 'A Viking specialist will help you find the right system.', submit: 'Send my request' },
  repair: { question: 'Where can we reach you about your repair?', sub: 'Tell us how to reach you and we’ll be in touch.', submit: 'Request service' },
  maintenance: { question: 'Almost done. Where can we reach you?', sub: 'Our maintenance plan details are on the next screen.', submit: 'See the plan' },
  commercial: { question: 'Where can we reach you about your business?', sub: 'Tell us how to reach you and we’ll be in touch.', submit: 'Send my request' },
};

export const NAME_LABEL = 'Full name';
export const PHONE_LABEL = 'Phone';
export const EMAIL_LABEL = 'Email';
export const EMAIL_OPTIONAL = '(optional)';
export const ZIP_LABEL = 'ZIP code';

/**
 * Shown right above the submit button. Text-message lines follow section 8
 * of viking-hvac.com/terms-and-conditions/ (checked 2026-12-14).
 */
export function consentText(buttonLabel: string): string {
  return `By tapping “${buttonLabel}”, you agree that Viking Heating and Air Conditioning may call and text you at the number you entered about your request, including with automated technology. Consent to calls and texts is not a condition of purchase. Message frequency varies. Message and data rates may apply. Reply STOP to unsubscribe or HELP for help.`;
}

export const TERMS_URL = 'https://viking-hvac.com/terms-and-conditions/';
export const PRIVACY_URL = 'https://viking-hvac.com/privacy/';

export const NEEDS: Need[] = NEED_CHOICES.map((c) => c.id);
export const PROPERTIES: Property[] = ['residential', 'commercial'];
export const SYSTEM_IDS: string[] = SYSTEM_CHOICES.map((c) => c.id);
export const SIZE_IDS: string[] = SIZE_CHOICES.map((c) => c.id);

/** The price tier this answer set gets, or null (repair, maintenance, commercial, over 2,500, not sure). */
export function priceTier(need: Need | undefined, size: SizeId | undefined, property?: Property): QuoteTier | null {
  if (need !== 'new' || property === 'commercial') return null;
  return tierForTons(size);
}

/** Which contact-step copy an answer set gets. */
export function contactKind(need: Need | undefined, size: SizeId | undefined, property?: Property): ContactKind {
  if (priceTier(need, size, property)) return 'priced';
  if (property === 'commercial' || need === 'commercial') return 'commercial';
  if (need === 'repair') return 'repair';
  if (need === 'maintenance') return 'maintenance';
  return 'new';
}

export function labelFor<T extends string>(choices: Choice<T>[], id: string | undefined): string {
  return choices.find((c) => c.id === id)?.label ?? '';
}
