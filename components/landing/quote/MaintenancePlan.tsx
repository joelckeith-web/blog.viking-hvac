import { siteConfig } from '@/lib/site-config';
import { MAINTENANCE_CHECKOUT_ENABLED } from '@/lib/quote-config';
import { PhoneIcon } from './QuoteHeader';

/*
 * Maintenance plan offer for residential maintenance leads (top of the results page).
 * Sources (docs/lp-quote-copy-deck.md):
 * - headline: Cody Doll, 2026-11-24 (thread 1a17ec5bdf3fe00a)
 * - plan name, $179.90 per unit per year, benefits, "Filters and belts not included.":
 *   Viking TRUTH doc, approved PM brochure (Nikki/Mary Ann, Oct 2026)
 * - "Repairs not included.": Jan 2027 Stroll ad fine print; "Each unit is priced separately.": Dec 2026 email
 */

const BENEFITS = [
  'Summer 40-point tune-up with basic outdoor coil cleaning',
  'Winter 40-point tune-up',
  '15% discount on repairs',
  'Priority scheduling',
  'No overtime charges',
  'Maintenance reminders',
];

/**
 * Slot for a future "Buy the plan online" checkout button.
 * Hidden: MAINTENANCE_CHECKOUT_ENABLED is false and no payment is built.
 */
function MaintenanceCheckoutSlot() {
  if (!MAINTENANCE_CHECKOUT_ENABLED) return null;
  // TODO(checkout): render the "Buy the plan online" button here once checkout exists.
  return null;
}

export function MaintenancePlan() {
  return (
    <section id="maintenance-plan" className="bg-[#F7F8FA] px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14">
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 text-center text-sm font-extrabold text-[#EB2127]">SERVICE PLUS MAINTENANCE AGREEMENT</p>
        <h1 className="mx-auto mb-3 max-w-3xl text-center text-3xl font-black leading-tight sm:text-5xl">
          Have your cooling and heating system’s maintenance covered all year for only $179.90
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-center text-[17px]">
          Thanks, we’ve got your info and will be in touch. Want to talk now? Give us a call.
        </p>
        <div id="plan-card" className="grid overflow-hidden rounded-2xl border-2 border-[#E1243B] bg-white md:grid-cols-[1fr_1.15fr]">
          <div className="bg-[#021735] p-8 text-white sm:p-10">
            <div className="text-6xl font-black leading-none sm:text-7xl">$179.90</div>
            <p className="mt-2 text-lg font-bold">per unit, per year</p>
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              data-cta="maintenance-plan"
              className="mt-8 flex h-14 items-center justify-center gap-2 rounded-full bg-[#E1243B] text-lg font-black text-white transition-colors hover:bg-[#B81C30]"
            >
              <PhoneIcon /> Call {siteConfig.phone}
            </a>
            <MaintenanceCheckoutSlot />
          </div>
          <div className="p-8 sm:p-10">
            <h2 className="text-xl font-black">What the plan includes</h2>
            <ul className="mt-4 grid gap-3">
              {BENEFITS.map((b) => (
                <li key={b} className="flex gap-3 text-[16px]">
                  <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FDE3E5] text-sm font-black text-[#E1243B]">✓</span>
                  {b}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-[#5A6478]">
              Filters and belts not included. Repairs not included. Each unit is priced separately.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
