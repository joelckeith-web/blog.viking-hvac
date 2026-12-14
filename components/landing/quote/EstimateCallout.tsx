'use client';

import { useEffect, useState } from 'react';
import { PhoneIcon } from './QuoteHeader';

/**
 * Non-blocking call prompt for priced results. It appears only after the
 * estimate has been on screen for 8 seconds, or once the visitor scrolls past
 * it, and it can be dismissed. It never covers the estimate on first view.
 */
export function EstimateCallout({ phone, phoneRaw, targetId = 'estimate' }: { phone: string; phoneRaw: string; targetId?: string }) {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    let timer: number | undefined;
    const reveal = () => setShow(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (timer === undefined) timer = window.setTimeout(reveal, 8000);
        } else if (entry.boundingClientRect.bottom < 0) {
          // Scrolled past the estimate.
          reveal();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [targetId]);

  if (!show || dismissed) return null;

  return (
    <div
      role="complementary"
      aria-label="Talk to a Viking specialist"
      className="quiz-step fixed inset-x-3 bottom-3 z-40 rounded-2xl border-2 border-[#E1243B] bg-white p-5 text-[#152350] shadow-[0_18px_48px_rgba(2,23,53,0.3)] sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[380px]"
    >
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Close"
        className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full text-2xl leading-none text-[#4A5568] hover:bg-[#F2F4F7]"
      >
        ×
      </button>
      <p className="pr-8 text-xl font-black leading-snug">Let’s confirm this estimate fits your home</p>
      <p className="mt-1.5 text-[15px] leading-relaxed">We’ll confirm the right size for your home and go over your options.</p>
      <a
        href={`tel:${phoneRaw}`}
        data-cta="callout"
        className="mt-4 flex h-12 items-center justify-center gap-2 rounded-full bg-[#E1243B] text-base font-black text-white transition-colors hover:bg-[#B81C30]"
      >
        <PhoneIcon /> Call Now · {phone}
      </a>
    </div>
  );
}
