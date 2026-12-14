/* eslint-disable @next/next/no-img-element */
import { siteConfig } from '@/lib/site-config';

export function PhoneIcon({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"
      />
    </svg>
  );
}

/**
 * Quote funnel header: logo (no link, so the funnel has no navigation exit)
 * and one tap-to-call pill. It sits at the top, so it never covers the form.
 */
export function QuoteHeader({ sticky = true }: { sticky?: boolean }) {
  return (
    <header
      className={`${sticky ? 'sticky top-0' : ''} z-30 h-16 shrink-0 bg-[#021735] border-b border-white/10`}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <img
          src="/lp/quote/viking-logo-white.png"
          alt="Viking Heating and Air Conditioning"
          width={800}
          height={292}
          className="h-9 w-auto"
        />
        <a
          href={`tel:${siteConfig.phoneRaw}`}
          data-cta="header-call"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-[#E1243B] px-4 text-[15px] font-bold text-white transition-colors hover:bg-[#B81C30] sm:px-5 sm:text-base"
        >
          <PhoneIcon />
          <span className="sr-only sm:not-sr-only">Call&nbsp;</span>
          {siteConfig.phone}
        </a>
      </div>
    </header>
  );
}
