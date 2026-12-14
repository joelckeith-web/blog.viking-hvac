'use client';

import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
    __vqCtx?: QuizContext;
  }
}

/** Parameters sent with every quote-funnel dataLayer event. */
export interface QuizContext {
  lp_variant: string;
  need: string;
  property: string;
  system: string;
  size: string;
  city: string;
}

const KEY = 'vq_ctx';

export function emptyContext(lp_variant: string): QuizContext {
  return { lp_variant, need: '', property: '', system: '', size: '', city: '' };
}

export function setContext(ctx: QuizContext) {
  window.__vqCtx = ctx;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(ctx));
  } catch {
    /* storage blocked: in-memory only */
  }
}

export function getContext(): QuizContext | undefined {
  if (window.__vqCtx) return window.__vqCtx;
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as QuizContext) : undefined;
  } catch {
    return undefined;
  }
}

/** dataLayer push with the current quiz context merged in. */
export function track(event: string, params: Record<string, unknown> = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...(getContext() ?? {}), ...params });
}

/** Calls fbq once it exists (the pixel loads afterInteractive). */
export function fbqWhenReady(...args: unknown[]) {
  let tries = 0;
  const go = () => {
    if (typeof window.fbq === 'function') window.fbq(...args);
    else if (tries++ < 25) window.setTimeout(go, 200);
  };
  go();
}

/**
 * One listener for the whole funnel. Any link or button with
 * data-track-event="<event>" pushes that event (with data-cta as
 * cta_location); any tel: link also sends Meta "Contact".
 * Untagged tel: links push telEvent (call_click, or results_call_click on results).
 */
export function ClickTracker({ telEvent = 'call_click' }: { telEvent?: string }) {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest('a, button') as HTMLElement | null;
      if (!el) return;
      const href = el.getAttribute('href') ?? '';
      const isTel = href.startsWith('tel:');
      const event = el.dataset.trackEvent ?? (isTel ? telEvent : undefined);
      if (!event) return;
      track(event, { cta_location: el.dataset.cta ?? '' });
      if (isTel && typeof window.fbq === 'function') {
        window.fbq('track', 'Contact');
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [telEvent]);
  return null;
}

/** Results page: stores the quiz context from the URL and sends the view events once. */
export function ResultsViewTracker({ ctx, priced }: { ctx: QuizContext; priced: boolean }) {
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    setContext(ctx);
    track('quiz_results_view', { price_shown: priced });
    fbqWhenReady('track', 'ViewContent', {
      content_name: 'Viking Quote Quiz Results',
      content_category: ctx.need || 'unknown',
      ...(ctx.size ? { content_ids: [ctx.size] } : {}),
    });
  }, [ctx, priced]);
  return null;
}
