/**
 * Real Google reviews for Viking, quoted word for word (whole sentences only).
 * Source: the Trustindex widget on viking-hvac.com (each review is marked
 * "Posted on Google" and linked to Viking's Google place,
 * place_id ChIJYXSnVIcHK4cRsYunCS6JiyU). Pulled 2026-12-07.
 * Names are shown as first name + last initial. All are 5-star reviews.
 */
export type Review = { name: string; quote: string; month: string };

export const REVIEWS = {
  latasha: {
    name: 'Latasha S.',
    quote:
      'Scott from Viking was absolutely wonderful! His extensive knowledge, professionalism, and genuine willingness to help made for an exceptional customer service experience. He was friendly, attentive, and took the time to ensure all of my questions were answered.',
    month: 'Dec 2026',
  },
  cheyenne: {
    name: 'Cheyenne M.',
    quote: 'Scott was so awesome, he got our AC fixed so fast!',
    month: 'Dec 2026',
  },
  evangelina: {
    name: 'Evangelina P.',
    quote: 'Scott was great and fixed our AC unit.',
    month: 'Dec 2026',
  },
  paulR: {
    name: 'Paul R.',
    quote:
      'There are a lot of options when choosing an HVAC company. I would not hesitate to have Viking help you with whatever your needs are.',
    month: 'Dec 2026',
  },
  paulB: {
    name: 'Paul B.',
    quote:
      'I signed up for another one year plan. My system has always been working well ever since I’ve hired you guys Viking.',
    month: 'Dec 2026',
  },
  abigail: {
    name: 'Abigail K.',
    quote:
      'Scott did a great job with our routine furnace check. Pleasant, professional, and explained everything in an easy to understand way. Team members like Scott are why we stay with Viking year after year!',
    month: 'Dec 2026',
  },
} satisfies Record<string, Review>;

export type ReviewKey = keyof typeof REVIEWS;
