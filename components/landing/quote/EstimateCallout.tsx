'use client';

import { useEffect, useRef, useState } from 'react';
import { PhoneIcon } from './QuoteHeader';

/**
 * Non-blocking call prompt for priced results. It never shows on first view
 * and never overlaps the estimate card: it appears only after the visitor has
 * scrolled and the card sits fully above the space the prompt occupies, and
 * it hides again if the card scrolls back under it. It can be dismissed.
 */
export function EstimateCallout({ phone, phoneRaw, targetId = 'estimate-card' }: { phone: string; phoneRaw: string; targetId?: string }) {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = document.getElementById(targetId);
    if (!card) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const rect = card.getBoundingClientRect();
      // Height of the prompt plus its margin; before first render use a safe estimate.
      const promptSpace = (boxRef.current?.offsetHeight ?? 260) + 32;
      const clear = rect.bottom < window.innerHeight - promptSpace;
      setShow(window.scrollY > 0 && clear);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(check);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [targetId]);

  if (dismissed) return null;

  return (
    <div
      ref={boxRef}
      role="complementary"
      aria-label="Talk to a Viking specialist"
      aria-hidden={!show}
      className={`fixed inset-x-3 bottom-3 z-40 rounded-2xl border-2 border-[#E1243B] bg-white p-5 text-[#152350] shadow-[0_18px_48px_rgba(2,23,53,0.3)] transition-[opacity,transform] duration-300 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[380px] ${
        show ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Close"
        tabIndex={show ? 0 : -1}
        className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full text-2xl leading-none text-[#4A5568] hover:bg-[#F2F4F7]"
      >
        ×
      </button>
      <p className="pr-8 text-xl font-black leading-snug">Let’s confirm this estimate fits your home</p>
      <p className="mt-1.5 text-[15px] leading-relaxed">We’ll confirm the right size for your home and go over your options.</p>
      <a
        href={`tel:${phoneRaw}`}
        data-cta="callout"
        tabIndex={show ? 0 : -1}
        className="mt-4 flex h-12 items-center justify-center gap-2 rounded-full bg-[#E1243B] text-base font-black text-white transition-colors hover:bg-[#B81C30]"
      >
        <PhoneIcon /> Call Now · {phone}
      </a>
    </div>
  );
}
