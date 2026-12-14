# Viking quote quiz — copy deck (lp.viking-hvac.com/quote)

Branch `lp-native-quiz`, built 2026-12-14. Every user-facing string in the native quiz, the
results page and the lead email, with the source of each factual claim. Code sources:
`lib/quote-quiz.ts` (questions, choices, consent), `components/landing/quote/QuoteQuiz.tsx`
(quiz UI), `app/lp/quote/results/page.tsx` + `components/landing/QuoteResultsReveal.tsx`
(results), `app/api/lp/quote-lead/route.ts` (email). Pricing: `lib/quote-tiers.ts`.

Sources used below:
- **[S1] Live site, checked 2026-12-14:** viking-hvac.com home, /about-us/, /financing/ (Trustindex widget
  "EXCELLENT · Based on 510 reviews · Posted on Google", aggregate ratingValue 4.9; /about-us/ "servicing the
  Phoenix Metro Valley since 2016", "24/7 emergency service"); /contact-us/ ("Champion Authorized Dealer",
  "Mitsubishi Diamond Contractor", "No obligation"); /terms-and-conditions/ section 8 Text Messages.
- **[S2] Mike's pricing via Valerie, 2026-10-22** (`lib/quote-tiers.ts`): one approximate monthly payment per size.
- **[S3] Approved financing disclaimer**, Viking-approved marketing email, July 2026 (`FINANCING_DISCLAIMER`, verbatim).
- **[S4] Typeform "Viking Lead Funnel" F95ggz7H, published definition fetched 2026-12-14** (public form JSON).
- **[S5] `lib/site-config.ts`** (phone, license, owners, address).
- **[S6] Real Google reviews** quoted word for word in `components/landing/ads/reviews.ts` (Trustindex on
  viking-hvac.com, pulled 2026-12-07).
- **[NEW]** New UI copy written for this build; makes no factual claim unless noted.

## Page chrome

| Where | Copy | Source |
|---|---|---|
| Browser title | Free HVAC Quote \| Viking HVAC | [NEW] |
| Meta description (noindex page) | Get a free HVAC quote from Viking Heating and Air Conditioning. Answer a few quick questions. Family-owned since 2016. | "free quote … no obligation" on /contact-us/ [S1]; 2016 [S1] |
| Header logo alt | Viking Heating and Air Conditioning | [S5] |
| Header button | Call (480) 689-5167 (on phones: icon + (480) 689-5167) → tel:+14806895167 | [S5] |
| Footer (shared LP layout, unchanged) | © 2026 Viking Heating and Air Conditioning, LLC. All rights reserved. AZ ROC #316534 · Privacy Policy · Terms of Service · Visit Viking HVAC | [S5]; ROC number: see Open items |

## Step 1 (all visitors)

| Element | Copy | Source |
|---|---|---|
| H1 | Get your free HVAC quote | "Get Your Free HVAC Repair Quote. No obligation." /contact-us/ [S1] |
| Sub | A few quick taps. Replacing your system? See an estimated monthly payment. | [NEW]; monthly estimate = [S2] |
| Trust line | ★★★★★ 4.9 · 500+ Google reviews | 4.9 rating, 510 Google reviews on 2026-12-14 [S1] |
| Trust line | Family-owned since 2016 | /about-us/ "since 2016", "Family-Owned" [S1] |
| Trust line | AZ ROC #316534 | [S5] — see Open items |
| Progress | Step 1 of 4 (Step N of 2 for repair / maintenance / commercial) | [NEW] |
| Question | What can we help you with? | Typeform Q1 title, verbatim [S4] |
| Choice | New system or replacement — *See an estimated monthly payment* | Typeform "New System / Replacement" [S4]; hint [NEW] |
| Choice | Repair — *Something isn’t working right* | Typeform "Repair / Fix an Issue" [S4] |
| Choice | Maintenance or tune-up | Typeform "Maintenance / Tune-Up" [S4] |
| Choice | Commercial property — *Any service for a business* | Typeform Q2 "Commercial" choice, merged into Q1 [S4] |

## Step 2 (new system only)

| Element | Copy | Source |
|---|---|---|
| Back button | Back | [NEW] |
| Question | How do you heat and cool your home? | Joel's 10/23 spec (Semper Fi model) |
| Choice | Electric heat pump system — *Split system: one unit outside, one inside* | label from `SYSTEM_CATEGORIES`; hint [NEW], general HVAC description |
| Choice | Gas furnace and AC — *Furnace inside, AC unit outside* | same |
| Choice | Gas package unit — *One all-in-one unit with gas heat* | same |
| Choice | Electric heat pump package unit — *One all-in-one electric unit* | same |
| Choice | Not sure | Joel's 10/23 spec |

## Step 3 (new system only)

| Element | Copy | Source |
|---|---|---|
| Question | About how big is your home? | [NEW], replaces Typeform "How many square feet is your Residential property?" [S4] |
| Helper | An estimate is fine. This helps us size your system correctly. | Typeform Q3 description [S4] (dash replaced with a period) |
| Choices | Up to 1,000 sq ft · 1,001 – 1,250 sq ft · 1,251 – 1,500 sq ft · 1,501 – 1,750 sq ft · 1,751 – 2,000 sq ft · 2,001 – 2,500 sq ft · Over 2,500 sq ft · Not sure | cutoffs = [S2] upper bounds (same as the Typeform endings) |

## Contact step (everyone)

| Element | Copy | Source |
|---|---|---|
| Question | Last step: where can we reach you? | [NEW] |
| Sub (price path) | Your estimate is on the next screen. | [NEW] |
| Sub (no-price paths) | A Viking specialist will reach out about your request. | [NEW] |
| Labels | First name · Phone · Email · ZIP code | Typeform contact fields + ZIP question [S4] |
| Phone placeholder | (480) 555-0123 | [NEW] (555 fictional number) |
| Errors | Please enter your first name. · Please enter a 10-digit phone number. · Please enter a valid email. · Please enter a 5-digit ZIP code. | [NEW] |
| Consent (directly above the button) | By tapping “See my estimate” (or “Send my request”), you agree that Viking Heating and Air Conditioning may call and text you at the number you entered about your request, including with automated technology. Consent is not a condition of purchase. Message frequency varies. Message and data rates may apply. Reply STOP to unsubscribe or HELP for help. See our Terms and Privacy Policy. | Text-message sentences from /terms-and-conditions/ section 8 [S1]; call/automated sentence [NEW]; links → viking-hvac.com/terms-and-conditions/ and /privacy/ |
| Button (new system, size up to 2,500) | See my estimate | [NEW] |
| Button (all other paths) | Send my request | [NEW] |
| Sending state | Sending… | [NEW] |
| Submit errors | Something went wrong. Please try again or call us. · Too many requests. Please call us instead. · We could not send your request. Please call us. | [NEW] |
| Under the form | Rather talk now? (480) 689-5167 | [S5] |

## Results page (`/quote/results`)

Existing design from `lp-typeform-quote`; changes in this build are marked **changed**.

| Element | Copy | Source |
|---|---|---|
| Browser title | Your New System Estimate \| Viking HVAC | existing |
| H1 (new system) | Meet the team that will take care of your new system | existing |
| H1 (repair / maintenance / commercial) — **changed** | Meet the team that will take care of you | [NEW] |
| Sub (with price) | Thanks, we’ve got your info. A Viking specialist will call you shortly, and your estimate is just below. | existing (Typeform ending wording "A Viking specialist will call you shortly" [S4]) |
| Sub (no price) — **changed** | Thanks, we’ve got your info. A Viking specialist will call you shortly. Want to talk now? Give us a call. | [S4] + [NEW] |
| Hero button (no price only) — **changed** | Call Now · (480) 689-5167 | [S5] |
| Chips | Champion Authorized Dealer · Mitsubishi Diamond Contractor · AZ ROC #316534 | /contact-us/ [S1]; ROC [S5] |
| Stat band | 500+ Google reviews (**changed** from 480+) · 24/7 Emergency service · 2016 Family-owned since · 10-yr Labor warranty | [S1] / [S1] / [S1] / see Open items |
| Stat band, 4th stat on repair / maintenance / commercial — **changed** | 29+ Cities served | "29+ Cities Served" on /contact-us/ [S1] |
| Card | Family-owned since 2016 — Owned and run by Nikki and Kelly Bridge, right here in the Valley. You talk to real people, not a call center. | [S1] 2016; owners [S5] |
| Card | 10-year labor warranty — Every new system we install comes with a 10-year labor warranty, so the work is covered long after the install. | existing — see Open items |
| Card | Financing on approved credit — Spread the cost of a new system over time through our financing partner, Synchrony. | [S3] |
| Reviews H2 | What Valley homeowners say | existing |
| Reviews line | 4.9 stars · 500+ Google reviews | [S1] |
| Reviews — **changed** (were unsourced) | Latasha S., Paul R., Abigail K. · Google review · Dec 2026, word for word | [S6] |
| Contact card | Viking Heating and Air Conditioning · 3225 N Arizona Ave, Suite C-12, Chandler, AZ 85225 · Open 24/7 · AZ ROC #316534 | [S5]; 24/7 [S1] |
| Estimate eyebrow | YOUR NEW SYSTEM ESTIMATE (new system only) | existing |
| Estimate H2 | Your new {system type} / For a home your size (**changed**: keeps "AC" capitalized; was "gas furnace and ac") | existing |
| Estimate card | RECOMMENDED SIZE · {2–5}-ton {system} · Sized for homes up to {N} sq ft · ${monthly}/month · about, on approved credit through Synchrony | [S2], [S3] |
| Estimate bullets | Installed by the Viking crew · 10-year labor warranty on new systems · We confirm the right size before anything is ordered | existing — warranty: see Open items |
| Estimate button | Call Now · (480) 689-5167 | [S5] |
| Disclaimer (verbatim) | Approximate monthly payments shown for illustration, on approved credit through our financing partner (Synchrony). Your actual payment depends on the system you choose, loan term, and credit approval. | [S3] |
| Overlay (price paths only) | YOUR ESTIMATE IS READY · Talk to a Viking specialist now · We’ll confirm the right size for your home, walk you through your options and answer any questions. · Call Now · (480) 689-5167 · See my estimate first | existing |
| No-price card H2 (new system, over 2,500 / not sure) | Let’s size your system together · Call us and a Viking specialist will put together the right options for your home. | existing |
| No-price card H2 (repair / maintenance / commercial) — **changed** | We’ve got your request · A Viking specialist will call you shortly. Want to talk now? Give us a call. | [S4] + [NEW] |

## Lead email (internal)

| Element | Copy |
|---|---|
| Subject (production) | New Quote Funnel Lead — {first name} |
| Subject (preview / local / ?test=1) | [TEST] New Quote Funnel Lead — {first name} |
| From | Viking HVAC Quote Funnel <SMTP_USER> |
| To (production) | info@viking-hvac.com, nikki@viking-hvac.com |
| To (test) | joel.keith@aspbranding.com |
| Header | New Quote Funnel Lead · From lp.viking-hvac.com/quote (test: "TEST SUBMISSION — not sent to Viking.") |
| Body | Call {name}: {phone} link, then rows: Name, Phone, Email, ZIP, Needs, Property, Heats and cools with, Home size, Shown on results page ("{n}-ton system, about ${m}/month on approved credit" or "No price shown (custom quote, call to size)"), Consent (exact text shown + accepted timestamp), utm_source/medium/campaign/term/content/id, fbclid, gclid, gbraid, wbraid, landing_url, referrer, Lead ID, Submitted |

## Open items (facts not confirmed against a primary source on 2026-12-14)

1. **AZ ROC #316534** — from `lib/site-config.ts` and the brief. Not found in the text of viking-hvac.com
   home, /about-us/, /contact-us/, /install/, /financing/, privacy or terms pages, nor in Viking's BBB profile,
   on 2026-12-14. Check: Arizona ROC contractor search (roc.az.gov) for "Viking Heating and Air Conditioning".
2. **10-year labor warranty** (results page, pre-existing copy) — not found on the live site pages above.
   Project note says Valerie confirmed it 2026-10-30 (on-hold script thread); not re-checked this session.
3. **Consent wording** — the Typeform terms/"I accept" text is not in the published Typeform definition
   (published version last updated 2026-10-23 has no terms question), so it could not be reused. The consent
   above is new text built from Viking's own Terms section 8. Needs Joel/Viking sign-off.
