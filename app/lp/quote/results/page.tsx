import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import { siteConfig } from '@/lib/site-config';
import { QuoteResultsReveal } from '@/components/landing/QuoteResultsReveal';
import { QuoteHeader } from '@/components/landing/quote/QuoteHeader';
import { ResultsViewTracker } from '@/components/landing/quote/ResultsViewTracker';
import { FINANCING_DISCLAIMER, categoryLabel } from '@/lib/quote-tiers';
import { NEEDS, priceTier, type Need } from '@/lib/quote-quiz';

type ResultsSearch = { need?: string; category?: string; size?: string };

function readNeed(needParam: string | undefined): Need {
  // Links without ?need= (older funnel) are new-system results.
  return NEEDS.includes(needParam as Need) ? (needParam as Need) : 'new';
}

export async function generateMetadata({ searchParams }: { searchParams: Promise<ResultsSearch> }): Promise<Metadata> {
  const { need, size } = await searchParams;
  const priced = !!priceTier(readNeed(need), size);
  return {
    // The root layout's title template is skipped: absolute titles only.
    title: { absolute: priced ? 'Your New System Estimate | Viking HVAC' : 'Thanks, we’ve got your request | Viking HVAC' },
    robots: { index: false, follow: false },
  };
}

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '600', '700', '800', '900'] });

// Google review count: the live viking-hvac.com Trustindex widget showed
// "Based on 510 reviews" on 2026-12-14; its JSON-LD aggregateRating is 4.9.
const REVIEW_COUNT = '500+';

// Real Google reviews, word for word, as rendered in the Trustindex widget on
// viking-hvac.com/about-us/ (captured 2026-12-14 14:35 ET). Latasha's review is
// quoted to the end of its third sentence (whole sentences only).
const REVIEWS = [
  {
    name: 'Latasha S.',
    month: 'Dec 2026',
    quote:
      'Scott from Viking was absolutely wonderful! His extensive knowledge, professionalism, and genuine willingness to help made for an exceptional customer service experience. He was friendly, attentive, and took the time to ensure all of my questions were answered.',
  },
  {
    name: 'T.J. A.',
    month: 'Dec 2026',
    quote:
      'Scott is professional, courteous service and great communication from home office. I would happily suggest their services for all heating and A/C needs.',
  },
  {
    name: 'Davina',
    month: 'Dec 2026',
    quote:
      'Thank you for sending Scott!! We had our routine maintenance follow-up and he was amazing! He genuinely cares about his customers and is very knowledgeable! Thank you again',
  },
];

const FAMILY_CARD = { title: 'Family-owned since 2016', body: 'Owned and run by Nikki and Kelly Bridge, right here in the Valley.' };

// New-system results: warranty (Valerie Saffel, 2026-10-22) + financing (approved disclaimer).
const NEW_SYSTEM_CARDS = [
  FAMILY_CARD,
  { title: '10-year labor warranty', body: 'Viking offers a 10-year labor warranty, so the work is covered long after the install.' },
  { title: 'Financing on approved credit', body: 'Spread the cost of a new system over time through our financing partner, Synchrony.' },
];

// Repair, maintenance and commercial results (viking-hvac.com /about-us/ and /contact-us/).
const SERVICE_CARDS = [
  FAMILY_CARD,
  { title: '24/7 emergency service', body: 'AC out at night or on a weekend? Call us any time.' },
  { title: '29+ cities served', body: 'We serve 29+ cities across the Valley from our Chandler office.' },
];

const CHIPS = [
  'Champion Authorized Dealer',
  'Mitsubishi Diamond Contractor & Trane Dealer',
  'Day & Night Dealer',
  siteConfig.license,
];

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

// "Gas furnace and AC" → "gas furnace and AC" (keeps AC capitalized mid-sentence).
function sentenceCase(label: string): string {
  return label.charAt(0).toLowerCase() + label.slice(1);
}

export default async function QuoteResults({
  searchParams,
}: {
  searchParams: Promise<ResultsSearch>;
}) {
  const { need: needParam, category, size } = await searchParams;
  const need = readNeed(needParam);
  const tier = priceTier(need, size);
  const system = categoryLabel(category);
  const isNew = need === 'new';
  const cards = isNew ? NEW_SYSTEM_CARDS : SERVICE_CARDS;
  const thanks = 'Thanks, we’ve got your info and will be in touch. Want to talk now? Give us a call.';

  return (
    <div className={`${poppins.className} flex-1 bg-white text-[#152350]`}>
      <QuoteHeader />
      <ResultsViewTracker need={need} size={size ?? ''} priced={!!tier} />

      {/* Credibility hero */}
      <section className="relative overflow-hidden bg-[#021735] text-white">
        <img src="/lp/quote/team-with-vans.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <span aria-hidden="true" className="absolute -top-10 -bottom-10 right-[14%] hidden xl:block w-9 bg-[#EB2127] -skew-x-[18deg]" />
        <span aria-hidden="true" className="absolute -top-10 -bottom-10 right-[calc(14%-48px)] hidden xl:block w-9 bg-[#004281] -skew-x-[18deg]" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <h1 className="max-w-3xl text-4xl sm:text-5xl font-black leading-[1.15] mb-5">
            {isNew ? 'Meet the team that will take care of your new system' : 'Meet the team that will take care of you'}
          </h1>
          <p className="max-w-2xl text-lg text-white/85 leading-relaxed mb-8">
            {tier
              ? 'Thanks, we’ve got your info. A Viking specialist will call you shortly, and your estimate is just below.'
              : thanks}
          </p>
          {!tier && (
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              data-cta="results-hero-call"
              className="mb-8 inline-flex min-h-14 items-center gap-2 rounded-full bg-[#E1243B] px-7 text-lg font-black text-white shadow-[0_10px_24px_rgba(225,36,59,0.35)] transition-colors hover:bg-[#B81C30]"
            >
              <PhoneIcon /> Call Now · {siteConfig.phone}
            </a>
          )}
          <div className="flex flex-wrap gap-2 mb-8">
            {CHIPS.map((chip) => (
              <span key={chip} className="rounded-full bg-white text-[#152350] text-sm font-semibold px-4 py-2 shadow-[0_4px_12px_rgba(0,0,0,0.3)]">
                {chip}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl rounded-2xl bg-[#004281] p-5 text-center shadow-[0_10px_26px_rgba(0,0,0,0.35)]">
            {[
              [REVIEW_COUNT, 'Google reviews'],
              ['24/7', 'Emergency service'],
              ['2016', 'Family-owned since'],
              // The labor warranty covers new installs, so other paths show cities served
              // ("29+ Cities Served" on viking-hvac.com/contact-us/, 2026-12-14).
              isNew ? ['10-yr', 'Labor warranty'] : ['29+', 'Cities served'],
            ].map(([n, label]) => (
              <div key={label}>
                <div className="text-2xl sm:text-3xl font-black leading-tight">{n}</div>
                <div className="text-xs sm:text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Viking */}
      <section className="bg-[#F7F8FA] px-4 sm:px-6 py-16">
        <div className="max-w-6xl mx-auto grid gap-5 md:grid-cols-3">
          {cards.map((p) => (
            <div key={p.title} className="rounded-2xl border border-[#DDE1E7] bg-white p-8">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#FDE3E5]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E1243B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5 10 17.5 19 7" />
                </svg>
              </span>
              <h2 className="text-xl font-black mb-2">{p.title}</h2>
              <p className="text-[15px] leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="px-4 sm:px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl sm:text-4xl font-black mb-2">
            {need === 'commercial' ? 'What our customers say' : 'What Valley homeowners say'}
          </h2>
          <p className="text-center mb-10">
            <span className="text-[#F6B400] tracking-widest" aria-hidden="true">★★★★★</span>{' '}
            <b>4.9 stars · {REVIEW_COUNT} Google reviews</b>
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            {REVIEWS.map((r) => (
              <figure key={r.name} className="rounded-2xl border border-[#DDE1E7] bg-[#F7F8FA] p-7">
                <span className="text-[#F6B400] tracking-widest" aria-label="5 stars">★★★★★</span>
                <blockquote className="mt-3 text-[15px] leading-relaxed">&ldquo;{r.quote}&rdquo;</blockquote>
                <figcaption className="mt-4 text-sm font-extrabold">{r.name} · Google review · {r.month}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Crew photos + contact */}
      <section className="px-4 sm:px-6 pb-16">
        <div className="max-w-6xl mx-auto grid gap-4 sm:grid-cols-3">
          <img src="/lp/quote/ductwork-ladder.jpg" alt="Viking technician working on ductwork" className="aspect-[4/3] w-full rounded-2xl object-cover" />
          <img src="/lp/quote/tech-at-van.jpg" alt="Viking technician beside his service van" className="aspect-[4/3] w-full rounded-2xl object-cover object-top" />
          <img src="/lp/quote/office-on-phone.jpg" alt="Viking office team member on a customer call" className="aspect-[4/3] w-full rounded-2xl object-cover" />
        </div>
        <div className="max-w-6xl mx-auto mt-6 rounded-2xl bg-[#021735] text-white p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-black text-xl">{siteConfig.companyName}</p>
            <p className="text-white/80 text-sm">3225 N Arizona Ave, Suite C-12, Chandler, AZ 85225 · 24/7 emergency service · {siteConfig.license}</p>
          </div>
          <a href={`tel:${siteConfig.phoneRaw}`} className="inline-flex items-center gap-2 rounded-full bg-white text-[#021735] px-6 h-12 font-black shadow-[0_10px_26px_rgba(0,0,0,0.35)]">
            <PhoneIcon /> {siteConfig.phone}
          </a>
        </div>
      </section>

      {/* Results */}
      <section className="bg-[#F7F8FA] px-4 sm:px-6 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto">
          <QuoteResultsReveal phone={siteConfig.phone} phoneRaw={siteConfig.phoneRaw} withOverlay={!!tier}>
            {isNew && <p className="text-center text-sm font-extrabold text-[#EB2127] mb-2">YOUR NEW SYSTEM ESTIMATE</p>}
            {tier ? (
              <>
                <h2 className="text-center text-3xl sm:text-5xl font-black leading-tight mb-10">
                  {system ? `Your new ${sentenceCase(system)}` : 'For a home your size'}
                </h2>
                <div className="grid overflow-hidden rounded-2xl border-2 border-[#E1243B] bg-white md:grid-cols-2">
                  <img src="/lp/quote/crane-lift-install.jpg" alt={`Viking crew installing a new AC system`} className="h-full min-h-64 w-full object-cover" />
                  <div className="p-8 sm:p-10">
                    <p className="text-sm font-extrabold text-[#EB2127]">TYPICAL SIZE FOR HOMES YOUR SIZE</p>
                    <h3 className="text-4xl font-black mb-1">{tier.tons}-ton {system ? sentenceCase(system) : 'system'}</h3>
                    <p className="mb-6">Sized for homes up to {tier.maxSqft.toLocaleString('en-US')} sq ft</p>
                    <div className="rounded-2xl bg-[#021735] text-white p-6 mb-6">
                      <p className="text-base font-bold leading-none mb-2">About</p>
                      <div className="text-5xl font-black leading-none">
                        ${tier.monthly}
                        <span className="text-xl font-bold"> a month</span>
                      </div>
                      <p className="mt-2 text-sm text-white/85">on approved credit through Synchrony</p>
                    </div>
                    <ul className="space-y-2 text-[15px] mb-6">
                      {['Installed by our certified technicians', '10-year labor warranty', 'We confirm the right size before you commit'].map((li) => (
                        <li key={li} className="flex gap-3">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FDE3E5] text-[#E1243B] text-sm font-black" aria-hidden="true">✓</span>
                          {li}
                        </li>
                      ))}
                    </ul>
                    <a href={`tel:${siteConfig.phoneRaw}`} className="flex items-center justify-center gap-2 rounded-full bg-[#E1243B] hover:bg-[#B81C30] transition-colors h-14 text-lg font-black text-white">
                      <PhoneIcon /> Call Now · {siteConfig.phone}
                    </a>
                  </div>
                </div>
                <p className="mt-5 text-center text-xs italic text-[#5A6478] max-w-3xl mx-auto">{FINANCING_DISCLAIMER}</p>
              </>
            ) : (
              <div className="rounded-2xl border-2 border-[#E1243B] bg-white p-10 text-center">
                <h2 className="text-3xl font-black mb-3">
                  {isNew ? 'Let’s size your system together' : 'We’ve got your request'}
                </h2>
                <p className="mb-6">
                  {isNew
                    ? 'Call us and a Viking specialist will go over the right options for your home.'
                    : 'If it can’t wait, call us any time.'}
                </p>
                <a href={`tel:${siteConfig.phoneRaw}`} className="inline-flex items-center gap-2 rounded-full bg-[#E1243B] px-8 h-14 text-lg font-black text-white">
                  <PhoneIcon /> Call Now · {siteConfig.phone}
                </a>
              </div>
            )}
          </QuoteResultsReveal>
        </div>
      </section>
    </div>
  );
}
