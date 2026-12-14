import { siteConfig } from '@/lib/site-config';
import { MAINTENANCE_CHECKOUT_ENABLED } from '@/lib/quote-config';
import { PhoneIcon } from './QuoteHeader';

/*
 * Maintenance plan offer for residential maintenance leads.
 * Wording sources (docs/lp-quote-copy-deck.md):
 * - headline: Cody's Jan 2027 Stroll offer (thread 1a17ec5bdf3fe00a, 11/24)
 * - "$179.90 per unit", body and "How it works": Viking Dec 2026 maintenance email (dec_pma_text.md)
 * - fine print: Jan 2027 Stroll ad maintenance-plan line, plus "Each unit is priced separately." from the email
 */

const HOW_IT_WORKS = [
  {
    title: 'Check-ups twice a year.',
    body: 'Our techs check and tune up your system before the heat and before the cold, so small problems get caught early.',
  },
  { title: 'Priority scheduling.', body: 'Plan members get priority scheduling for in-season service calls.' },
  {
    title: 'Savings on repairs.',
    body: 'Members get a discount on repair work, and we send reminders so you never have to remember to book.',
  },
];

/**
 * Slot for a future "Buy the plan online" checkout button.
 * Hidden: MAINTENANCE_CHECKOUT_ENABLED is false and no payment is built.
 */
function MaintenanceCheckoutSlot() {
  if (!MAINTENANCE_CHECKOUT_ENABLED) return null;
  return null; // TODO(checkout): render the "Buy the plan online" button here once checkout exists.
}

export function MaintenancePlan() {
  return (
    <section id="maintenance-plan" className="bg-[#F7F8FA] px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border-2 border-[#E1243B] bg-white">
        <div className="grid md:grid-cols-[1fr_1.1fr]">
          <div className="bg-[#021735] p-8 text-white sm:p-10">
            <p className="text-sm font-extrabold tracking-wide text-[#FF8A8E]">MAINTENANCE PLAN</p>
            <div className="mt-3 text-6xl font-black leading-none sm:text-7xl">$179.90</div>
            <p className="mt-2 text-lg font-bold">per unit</p>
            <p className="mt-6 text-xl font-black leading-snug">
              Have your cooling and heating system’s maintenance covered all year for only $179.90
            </p>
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
            <p className="text-[17px] leading-relaxed">
              Our maintenance plan covers seasonal check-ups, priority scheduling and a discount on repairs, so small issues get caught before they turn into big ones.
            </p>
            <h3 className="mt-6 text-xl font-black">How it works</h3>
            <ul className="mt-3 grid gap-4">
              {HOW_IT_WORKS.map((h) => (
                <li key={h.title} className="flex gap-3">
                  <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FDE3E5] text-sm font-black text-[#E1243B]">✓</span>
                  <span className="text-[15px] leading-relaxed">
                    <b>{h.title}</b> {h.body}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-[#5A6478]">
              One year of maintenance on your home’s cooling and heating system, including bi-annual checks and tune-ups with basic coil cleaning. Repairs not included. Each unit is priced separately.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
