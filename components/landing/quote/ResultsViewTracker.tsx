'use client';

import { useEffect, useRef } from 'react';

/** Sends Meta ViewContent + a dataLayer event once when the results page opens. */
export function ResultsViewTracker({ need, size, priced }: { need: string; size: string; priced: boolean }) {
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'quiz_results_view', quiz_need: need, quiz_size: size, quiz_price_shown: priced });

    // The pixel loads afterInteractive; wait briefly for fbq to exist.
    let tries = 0;
    const fire = () => {
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'ViewContent', {
          content_name: 'Viking Quote Quiz Results',
          content_category: need || 'unknown',
          ...(size ? { content_ids: [size] } : {}),
        });
      } else if (tries++ < 25) {
        window.setTimeout(fire, 200);
      }
    };
    fire();
  }, [need, size, priced]);

  return null;
}
