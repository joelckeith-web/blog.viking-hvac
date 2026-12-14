/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import { siteConfig } from '@/lib/site-config';
import { QuoteHeader, PhoneIcon } from '@/components/landing/quote/QuoteHeader';
import { ClickTracker, ResultsViewTracker } from '@/components/landing/quote/tracking';
import { EstimateCallout } from '@/components/landing/quote/EstimateCallout';
import { FinancingSection } from '@/components/landing/quote/FinancingSection';
import { MaintenancePlan } from '@/components/landing/quote/MaintenancePlan';
import { FINANCING_DISCLAIMER, categoryLabel } from '@/lib/quote-tiers';
import { NEEDS, PROPERTIES, priceTier, type Need, type Property } from '@/lib/quote-quiz';
import { estimateFor, type QuoteOption } from '@/lib/quote-options';
import { OFFICE_CALLBACK_NOTE, SHOW_OFFICE_CALLBACK_NOTE, variantFor } from '@/lib/quote-config';
import { CITY_OPTIONS } from '@/lib/quote-cities';

type ResultsSearch = { need?: string; property?: string; category?: string; size?: string; city?: string; v?: string };

function readNeed(needParam: string | undefined): Need {
  // Links without ?need= (older funnel) are new-system results.
  return NEEDS.includes(needParam as Need) ? (needParam as Need) : 'new';
}

function readProperty(need: Need, p: string | undefined): Property {
  if (need === 'commercial') return 'commercial';
  return PROPERTIES.includes(p as Property) ? (p as Property) : 'residential';
}

export async function generateMetadata({ searchParams }: { searchParams: Promise<ResultsSearch> }): Promise<Metadata> {
  const q = await searchParams;
  const need = readNeed(q.need);
  const priced = !!priceTier(need, q.size, readProperty(need, q.property));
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

// New-system results. The warranty already shows in the stat band (and the
// estimate bullets) and financing has its own section, so neither repeats here.
// "Free second opinion": viking-hvac.com/about-us/ ("your FREE second opinion
// estimate, call our professionals at 480-689-5167", checked 2026-12-14).
const NEW_SYSTEM_CARDS = [
  FAMILY_CARD,
  { title: 'Free second opinion', body: 'Already have a quote? Call us for a free second opinion estimate.' },
  { title: '29+ cities served', body: 'We serve 29+ cities across the Valley from our Chandler office.' },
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

// "Gas furnace and AC" → "gas furnace and AC" (keeps AC capitalized mid-sentence).
function sentenceCase(label: string): string {
  return label.charAt(0).toLowerCase() + label.slice(1);
}

const LEVEL_LABEL: Record<QuoteOption['level'], string> = { good: 'Good', better: 'Better', best: 'Best' };

const ESTIMATE_BULLETS = ['Installed by our certified technicians', '10-year labor warranty', 'We confirm the right size before you commit'];

function Check() {
  return (
    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FDE3E5] text-[#E1243B] text-sm font-black" aria-hidden="true">
      ✓
    </span>
  );
}

function MonthlyHero({ monthly, size = 'lg' }: { monthly: number; size?: 'lg' | 'md' }) {
  return (
    <div className="rounded-2xl bg-[#021735] p-6 text-white">
      <p className="mb-1 text-base font-bold leading-none">About</p>
      <div className={`${size === 'lg' ? 'text-6xl sm:text-7xl' : 'text-5xl'} font-black leading-none tracking-tight`}>
        ${monthly}
        <span className="text-2xl font-bold">/month</span>
      </div>
      <p className="mt-2 text-[15px] text-white/90">on approved credit through Synchrony</p>
    </div>
  );
}

/** Full system price: renders only when Viking supplies one. */
function TotalPrice({ value }: { value?: number }) {
  if (typeof value !== 'number') return null;
  return <p className="mt-3 text-[15px]"><b>${value.toLocaleString('en-US')}</b> installed system price</p>;
}

export default async function QuoteResults({ searchParams }: { searchParams: Promise<ResultsSearch> }) {
  const q = await searchParams;
  const need = readNeed(q.need);
  const property = readProperty(need, q.property);
  const variant = variantFor(q.v);
  const tier = priceTier(need, q.size, property);
  const estimate = tier ? estimateFor(q.category, q.size) : null;
  const system = categoryLabel(q.category);
  const isNewRes = need === 'new' && property === 'residential';
  const isCommercial = property === 'commercial';
  const isMaintenanceRes = need === 'maintenance' && property === 'residential';
  const cards = isNewRes ? NEW_SYSTEM_CARDS : SERVICE_CARDS;
  const thanks = 'Thanks, we’ve got your info and will be in touch. Want to talk now? Give us a call.';
  const city = q.city && CITY_OPTIONS.includes(q.city) ? q.city : '';
  const ctx = {
    lp_variant: variant.id,
    need,
    property,
    system: q.category ?? '',
    size: q.size ?? '',
    city,
  };

  const credibility = (
    <section className="relative overflow-hidden bg-[#021735] text-white">
      <img src="/lp/quote/team-with-vans.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-25" />
      <span aria-hidden="true" className="absolute -top-10 -bottom-10 right-[14%] hidden xl:block w-9 bg-[#EB2127] -skew-x-[18deg]" />
      <span aria-hidden="true" className="absolute -top-10 -bottom-10 right-[calc(14%-48px)] hidden xl:block w-9 bg-[#004281] -skew-x-[18deg]" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        {estimate || isMaintenanceRes ? (
          // The estimate / plan above already carries the page's h1 and thanks line.
          <h2 className="max-w-3xl text-4xl sm:text-5xl font-black leading-[1.15] mb-8">
            {estimate ? 'Meet the team that will take care of your new system' : 'Meet the team that will take care of you'}
          </h2>
        ) : (
          <>
            <h1 className="max-w-3xl text-4xl sm:text-5xl font-black leading-[1.15] mb-5">
              {isNewRes ? 'Meet the team that will take care of your new system' : 'Meet the team that will take care of you'}
            </h1>
            <p className="max-w-2xl text-lg text-white/85 leading-relaxed mb-8">{thanks}</p>
            {SHOW_OFFICE_CALLBACK_NOTE && <p className="-mt-5 mb-8 text-lg font-bold">{OFFICE_CALLBACK_NOTE}</p>}
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              data-cta="hero"
              className="mb-8 inline-flex min-h-14 items-center gap-2 rounded-full bg-[#E1243B] px-7 text-lg font-black text-white shadow-[0_10px_24px_rgba(225,36,59,0.35)] transition-colors hover:bg-[#B81C30]"
            >
              <PhoneIcon /> Call Now · {siteConfig.phone}
            </a>
          </>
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
            isNewRes ? ['10-yr', 'Labor warranty'] : ['29+', 'Cities served'],
          ].map(([n, label]) => (
            <div key={label}>
              <div className="text-2xl sm:text-3xl font-black leading-tight">{n}</div>
              <div className="text-xs sm:text-sm">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <div className={`${poppins.className} flex-1 bg-white text-[#152350]`}>
      <QuoteHeader />
      <ClickTracker telEvent="results_call_click" />
      <ResultsViewTracker ctx={ctx} priced={!!estimate} />

      {estimate && (
        <>
          {/* The estimate comes first: no popup before the visitor sees it. */}
          <section id="estimate" className="bg-[#F7F8FA] px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14">
            <div className="mx-auto max-w-5xl">
              <p className="mb-2 text-center text-sm font-extrabold text-[#EB2127]">YOUR NEW SYSTEM ESTIMATE</p>
              <h1 className="mb-3 text-center text-3xl font-black leading-tight sm:text-5xl">
                {system ? `Your new ${sentenceCase(system)}` : 'Your estimate for a home your size'}
              </h1>
              <p className="mx-auto mb-8 max-w-2xl text-center text-[17px]">Thanks, we’ve got your info. A Viking specialist will call you shortly.</p>
              {SHOW_OFFICE_CALLBACK_NOTE && <p className="-mt-5 mb-8 text-center text-lg font-bold">{OFFICE_CALLBACK_NOTE}</p>}

              {estimate.options.length === 3 ? (
                <div id="estimate-card" className="grid gap-5 md:grid-cols-3">
                  {estimate.options.map((o) => (
                    <div key={o.level} className={`flex flex-col overflow-hidden rounded-2xl border-2 bg-white ${o.level === 'better' ? 'border-[#E1243B]' : 'border-[#DDE1E7]'}`}>
                      {o.image && <img src={o.image} alt={[o.brand, o.model].filter(Boolean).join(' ')} className="aspect-[4/3] w-full bg-[#F2F4F7] object-cover" />}
                      <div className="flex flex-1 flex-col p-6">
                        <p className="text-sm font-extrabold text-[#EB2127]">{LEVEL_LABEL[o.level].toUpperCase()}</p>
                        <h2 className="text-2xl font-black">{estimate.tons}-ton {[o.brand, o.model].filter(Boolean).join(' ') || (system ? sentenceCase(system) : 'system')}</h2>
                        {o.efficiency && <p className="mb-4 text-[15px]">{o.efficiency}</p>}
                        <MonthlyHero monthly={o.monthly} size="md" />
                        <TotalPrice value={o.totalPrice} />
                        <a href={`tel:${siteConfig.phoneRaw}`} data-cta="estimate" className="mt-5 flex h-12 items-center justify-center gap-2 rounded-full bg-[#E1243B] text-base font-black text-white transition-colors hover:bg-[#B81C30]">
                          <PhoneIcon /> Call Now
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div id="estimate-card" className="grid overflow-hidden rounded-2xl border-2 border-[#E1243B] bg-white md:grid-cols-2">
                  {/* Phones: the price comes first, the photo after it. */}
                  <img src="/lp/quote/crane-lift-install.jpg" alt="Viking crew installing a new AC system" className="order-last h-56 w-full object-cover md:order-first md:h-full md:min-h-64" />
                  <div className="p-7 sm:p-10">
                    <p className="text-sm font-extrabold text-[#EB2127]">TYPICAL SYSTEM FOR A HOME YOUR SIZE</p>
                    <h2 className="mb-1 text-3xl font-black sm:text-4xl">{estimate.tons}-ton {system ? sentenceCase(system) : 'system'}</h2>
                    <p className="mb-5">Sized for homes up to {estimate.maxSqft.toLocaleString('en-US')} sq ft</p>
                    <MonthlyHero monthly={estimate.options[0].monthly} />
                    <TotalPrice value={estimate.options[0].totalPrice} />
                    <ul className="my-6 space-y-2 text-[15px]">
                      {ESTIMATE_BULLETS.map((li) => (
                        <li key={li} className="flex gap-3">
                          <Check />
                          {li}
                        </li>
                      ))}
                    </ul>
                    <a href={`tel:${siteConfig.phoneRaw}`} data-cta="estimate" className="flex h-14 items-center justify-center gap-2 rounded-full bg-[#E1243B] text-lg font-black text-white transition-colors hover:bg-[#B81C30]">
                      <PhoneIcon /> Call Now · {siteConfig.phone}
                    </a>
                  </div>
                </div>
              )}
              <p className="mx-auto mt-5 max-w-3xl text-center text-xs italic text-[#5A6478]">{FINANCING_DISCLAIMER}</p>
            </div>
          </section>
          <EstimateCallout phone={siteConfig.phone} phoneRaw={siteConfig.phoneRaw} />
          <FinancingSection />
        </>
      )}

      {/* Home maintenance: the plan comes first, like the estimate on the priced path. */}
      {isMaintenanceRes && <MaintenancePlan />}

      {credibility}

      {!estimate && isNewRes && <FinancingSection />}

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
            {isCommercial ? 'What our customers say' : 'What Valley homeowners say'}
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
          <a href={`tel:${siteConfig.phoneRaw}`} data-cta="contact-card" className="inline-flex items-center gap-2 rounded-full bg-white text-[#021735] px-6 h-12 font-black shadow-[0_10px_26px_rgba(0,0,0,0.35)]">
            <PhoneIcon /> {siteConfig.phone}
          </a>
        </div>
      </section>

      {!estimate && (
        <section className="bg-[#F7F8FA] px-4 sm:px-6 py-16 sm:py-20">
          <div className="max-w-5xl mx-auto rounded-2xl border-2 border-[#E1243B] bg-white p-10 text-center">
            <h2 className="text-3xl font-black mb-3">{isNewRes ? 'Let’s size your system together' : 'We’ve got your request'}</h2>
            <p className="mb-6">
              {isNewRes ? 'Call us and a Viking specialist will go over the right options for your home.' : 'If it can’t wait, call us now.'}
            </p>
            <a href={`tel:${siteConfig.phoneRaw}`} data-cta="bottom-card" className="inline-flex items-center gap-2 rounded-full bg-[#E1243B] px-8 h-14 text-lg font-black text-white">
              <PhoneIcon /> Call Now · {siteConfig.phone}
            </a>
          </div>
        </section>
      )}
    </div>
  );
}
