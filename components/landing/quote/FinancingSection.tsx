/* eslint-disable @next/next/no-img-element */
import { siteConfig } from '@/lib/site-config';
import { FINANCING_DISCLAIMER } from '@/lib/quote-tiers';
import { SYNCHRONY_APPLY_URL, VIKING_FINANCING_URL } from '@/lib/quote-config';
import { PhoneIcon } from './QuoteHeader';

// Bullets quoted from viking-hvac.com/financing/ (checked 2026-12-14).
const POINTS = [
  'Convenient monthly payments to fit your budget',
  'Quick credit decisions',
  'Finance new installations, services, and repairs',
  'Pay off your loan anytime with no penalty',
];

/**
 * Synchrony financing band (modeled on the QC Mechanical financing section).
 * Viking's approved wording only: no rates or terms.
 */
export function FinancingSection({ id = 'financing' }: { id?: string }) {
  return (
    <section id={id} className="relative overflow-hidden bg-[#021735] px-4 py-16 text-white sm:px-6 sm:py-20">
      <span aria-hidden="true" className="absolute -bottom-10 -top-10 right-[8%] hidden w-10 -skew-x-[18deg] bg-[#E1243B] xl:block" />
      <span aria-hidden="true" className="absolute -bottom-10 -top-10 right-[calc(8%-56px)] hidden w-10 -skew-x-[18deg] bg-[#004281] xl:block" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_1fr] xl:pr-40">
        <div>
          <p className="mb-2 text-sm font-extrabold tracking-wide text-[#FF8A8E]">FINANCING AVAILABLE ON APPROVED CREDIT</p>
          <h2 className="text-3xl font-black leading-tight sm:text-5xl">A new system, on a budget that works</h2>
          <p className="mt-4 max-w-xl text-lg text-white/90">
            Spread the cost of a new system over time through our financing partner, Synchrony.
          </p>
          <ul className="mt-6 grid gap-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[17px]">
                <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E1243B] text-sm font-black">✓</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-white p-7 text-[#152350] shadow-[0_20px_50px_rgba(0,0,0,0.35)] sm:p-9">
          <div className="mb-5 inline-flex rounded-xl bg-[#021735] px-5 py-3">
            <img src="/lp/quote/synchrony-white.png" alt="Synchrony" className="h-8 w-auto" />
          </div>
          <h3 className="text-2xl font-black">Finance through Synchrony</h3>
          <p className="mt-2 text-[15px] leading-relaxed">Apply online, or call and we’ll walk you through your options.</p>
          <div className="mt-6 grid gap-3">
            <a
              href={SYNCHRONY_APPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-track-event="financing_click"
              data-cta="financing-apply"
              className="flex h-14 items-center justify-center rounded-full bg-[#004281] text-lg font-black text-white transition-colors hover:bg-[#00336A]"
            >
              Apply with Synchrony
            </a>
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              data-cta="financing"
              className="flex h-14 items-center justify-center gap-2 rounded-full bg-[#E1243B] text-lg font-black text-white transition-colors hover:bg-[#B81C30]"
            >
              <PhoneIcon /> Call {siteConfig.phone}
            </a>
          </div>
          <a
            href={VIKING_FINANCING_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-track-event="financing_click"
            data-cta="financing-details"
            className="mt-4 inline-block text-sm font-bold text-[#004281] underline"
          >
            See financing details
          </a>
          <p className="mt-4 text-xs italic leading-relaxed text-[#5A6478]">{FINANCING_DISCLAIMER}</p>
        </div>
      </div>
    </section>
  );
}
