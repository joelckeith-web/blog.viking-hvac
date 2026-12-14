# Viking quote quiz — copy deck (lp.viking-hvac.com/quote)

Branch `lp-native-quiz`, built 2026-12-14. Every user-facing string in the native quiz, the
results page and the lead email, with the source of each factual claim. Code sources:
`lib/quote-quiz.ts` (questions, choices, consent), `components/landing/quote/QuoteQuiz.tsx`
(quiz UI), `app/lp/quote/results/page.tsx` + `components/landing/QuoteResultsReveal.tsx`
(results), `app/api/lp/quote-lead/route.ts` (email). Pricing: `lib/quote-tiers.ts`.

Revised 2026-12-14 after the AIM review (one correction pass). Sources used below:
- **[S1] Live site, checked 2026-12-14:** viking-hvac.com home, /about-us/, /financing/ (Trustindex widget
  "EXCELLENT · Based on 510 reviews · Posted on Google"; page JSON-LD `aggregateRating` ratingValue 4.9,
  ratingCount 485 — the rendered widget shows the count and "EXCELLENT" but no numeric rating); /about-us/
  "servicing the Phoenix Metro Valley since 2016", "24/7 emergency service"; /contact-us/ ("Champion Authorized
  Dealer", "Mitsubishi Diamond Contractor", "29+ Cities Served", "No obligation"); /terms-and-conditions/
  section 8 Text Messages; /install/ ("Our certified technicians install your new HVAC system", "Manual J Load
  Calculation: Professional analysis to determine proper equipment sizing", "Free written estimate before any
  commitment."); /residential/hvac-installation/ FAQ ("we run a Manual J load calculation as part of every
  installation quote").
- **[S2] Mike's pricing via Valerie, 2026-10-22** (`lib/quote-tiers.ts`): one approximate monthly payment per size.
- **[S3] Approved financing disclaimer**, Viking-approved marketing email, July 2026 (`FINANCING_DISCLAIMER`, verbatim).
- **[S4] Typeform "Viking Lead Funnel" F95ggz7H, published definition fetched 2026-12-14** (public form JSON).
- **[S5] `lib/site-config.ts`** (phone, owners, address) and the **AZ ROC contractor search**, checked
  2026-12-14 in a headless browser (azroc.my.site.com/AZRoc/s/contractor-search, license 316534):
  "Viking Heating and Air Conditioning, LLC · Kelly Dean Bridge (Member) · Nicole Bridge (Member; Qualifying
  Party) · ROC 316534 · CR-39 Air Conditioning and Refrigeration · Active · MESA, AZ, 85210". Screenshot:
  ASP-Codex/viking-native-quiz-2026-12-14/evidence/roc-316534-results.png.
- **[S6] Real Google reviews**, word for word as rendered in the Trustindex widget on viking-hvac.com/about-us/,
  captured 2026-12-14 14:35 ET by headless browser (full capture: evidence/live-capture.json):
  - Latasha Smith, December 3, 2026 (quoted to the end of the third sentence): "Scott from Viking was absolutely
    wonderful! His extensive knowledge, professionalism, and genuine willingness to help made for an exceptional
    customer service experience. He was friendly, attentive, and took the time to ensure all of my questions were
    answered."
  - T.J. Andrews, December 8, 2026 (full): "Scott is professional, courteous service and great communication from
    home office. I would happily suggest their services for all heating and A/C needs."
  - Davina, December 7, 2026 (full): "Thank you for sending Scott!! We had our routine maintenance follow-up and
    he was amazing! He genuinely cares about his customers and is very knowledgeable! Thank you again"
- **[S7] Nikki Bridge, 2026-12-02, Gmail thread 1a17d51290f3219a:** "we are also Trane dealers and Day and
  Night" and "can you sperate Trane and day and night? It's more that Trane owns Mitsubishi so those two go
  together." → mockup chips "Mitsubishi Diamond Contractor & Trane Dealer" and "Day & Night Dealer".
- **[S8] Valerie Saffel, 2026-10-22, Gmail thread 1a15fd8216b27eb8 ("Re: On Hold Script"):** "And yes, we are
  still offering the 10-year labor warranty."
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
| Trust line | ★★★★★ 4.9 · 500+ Google reviews | 4.9 = JSON-LD aggregateRating on viking-hvac.com; 510 Google reviews in the live widget, 2026-12-14 [S1] |
| Trust line | Family-owned since 2016 | /about-us/ "since 2016", "Family-Owned" [S1] |
| Trust line | AZ ROC #316534 | AZ ROC lookup: active, CR-39 [S5] |
| Progress | Step 1 of 4 (Step N of 2 for repair / maintenance / commercial) | [NEW] |
| Question | What can we help you with? | Typeform Q1 title, verbatim [S4] |
| Choice | New system or replacement — *See an estimated monthly payment* | Typeform "New System / Replacement" [S4]; hint [NEW] |
| Choice | Repair — *Something isn’t working right* | Typeform "Repair / Fix an Issue" [S4] |
| Choice | Maintenance or tune-up | Typeform "Maintenance / Tune-Up" [S4] |
| Choice | Commercial property — *Service for your business* (**changed** from "Any service for a business") | Typeform Q2 "Commercial" choice, merged into Q1 [S4] |

## Step 2 (new system only)

| Element | Copy | Source |
|---|---|---|
| Back button | Back | [NEW] |
| Question | How do you heat and cool your home? | Joel's 10/23 spec (Semper Fi model) |
| Choice | Electric heat pump system (hint removed — no public reference cited) | label from `SYSTEM_CATEGORIES` |
| Choice | Gas furnace and AC (hint removed) | same |
| Choice | Gas package unit (hint removed) | same |
| Choice | Electric heat pump package unit (hint removed) | same |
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
| Consent (directly above the button) | By tapping “See my estimate” (or “Send my request”), you agree that Viking Heating and Air Conditioning may call and text you at the number you entered about your request, including with automated technology. Consent to calls and texts is not a condition of purchase. Message frequency varies. Message and data rates may apply. Reply STOP to unsubscribe or HELP for help. See our Terms and Privacy Policy. | (**changed**: "Consent to calls and texts…") Text-message sentences from /terms-and-conditions/ section 8 [S1]; call/automated sentence [NEW]; links → viking-hvac.com/terms-and-conditions/ and /privacy/ |
| Button (new system, size up to 2,500) | See my estimate | [NEW] |
| Button (all other paths) | Send my request | [NEW] |
| Sending state | Sending… | [NEW] |
| Submit errors | Something went wrong. Please try again or call us. · Too many requests. Please call us instead. · We could not send your request. Please call us. | [NEW] |
| Under the form | Rather talk now? (480) 689-5167 | [S5] |

## Results page (`/quote/results`)

Existing design from `lp-typeform-quote`; changes in this build are marked **changed**.

| Element | Copy | Source |
|---|---|---|
| Browser title — **changed** | Priced path: Your New System Estimate \| Viking HVAC · all other paths: Thanks, we’ve got your request \| Viking HVAC | [NEW] |
| H1 (new system) | Meet the team that will take care of your new system | existing |
| H1 (repair / maintenance / commercial) — **changed** | Meet the team that will take care of you | [NEW] |
| Sub (with price) | Thanks, we’ve got your info. A Viking specialist will call you shortly, and your estimate is just below. | existing (Typeform ending wording "A Viking specialist will call you shortly" [S4]) |
| Sub (no price: over 2,500 / not sure / repair / maintenance / commercial) — **changed** | Thanks, we’ve got your info and will be in touch soon. Want to talk now? Give us a call. | Typeform ending "Thanks! We've got your info and will be in touch." [S4] + [NEW]. "Call you shortly" stays only on the priced path. |
| Hero button (no price only) — **changed** | Call Now · (480) 689-5167 | [S5] |
| Chips — **changed** | Champion Authorized Dealer · Mitsubishi Diamond Contractor & Trane Dealer · Day & Night Dealer · AZ ROC #316534 | /contact-us/ [S1]; [S7]; [S5] |
| Stat band (new system) | 500+ Google reviews (**changed** from 480+) · 24/7 Emergency service · 2016 Family-owned since · 10-yr Labor warranty | [S1] / [S1] / [S1] / [S8] |
| Stat band, 4th stat on repair / maintenance / commercial — **changed** | 29+ Cities served | "29+ Cities Served" on /contact-us/ [S1] |
| Card (all paths) — **changed** | Family-owned since 2016 — Owned and run by Nikki and Kelly Bridge, right here in the Valley. | 2016 [S1]; owners [S5] (Nikki Bridge and Kelly Dean Bridge are the LLC members on the ROC record) |
| Card (new system only) — **changed** | 10-year labor warranty — Comes with a 10-year labor warranty, so the work is covered long after the install. | [S8] |
| Card (new system only) | Financing on approved credit — Spread the cost of a new system over time through our financing partner, Synchrony. | [S3] |
| Card (repair / maintenance / commercial) — **changed** | 24/7 emergency service — Emergency service is available 24/7. | /about-us/ "24/7 emergency service" [S1] |
| Card (repair / maintenance / commercial) — **changed** | 29+ cities served — From our shop in Chandler to 29+ cities across the Valley. | /contact-us/ "29+ Cities Served" [S1]; Chandler address [S5] |
| Reviews H2 — **changed** | Residential paths: What Valley homeowners say · commercial: What our customers say | existing / [NEW] |
| Reviews line | 4.9 stars · 500+ Google reviews | [S1] |
| Reviews — **changed** | Latasha S. · T.J. A. · Davina — each "Google review · Dec 2026", word for word | [S6] |
| Contact card — **changed** | Viking Heating and Air Conditioning · 3225 N Arizona Ave, Suite C-12, Chandler, AZ 85225 · 24/7 emergency service · AZ ROC #316534 | [S5]; [S1] |
| Estimate eyebrow | YOUR NEW SYSTEM ESTIMATE (new system only) | existing |
| Estimate H2 | Your new {system type} / For a home your size (**changed**: keeps "AC" capitalized; was "gas furnace and ac") | existing |
| Estimate card — **changed** | RECOMMENDED SIZE · {2–5}-ton {system} · Sized for homes up to {N} sq ft · About / ${monthly} a month / on approved credit through Synchrony (reads "About $126 a month on approved credit through Synchrony") | [S2], [S3] |
| Estimate bullets — **changed** | Installed by our certified technicians · 10-year labor warranty · We confirm the right size before anything is ordered | /install/ "Our certified technicians install your new HVAC system" [S1] · [S8] · /install/ Manual J + "Free written estimate before any commitment." and /residential/hvac-installation/ "Manual J load calculation as part of every installation quote" [S1] |
| Estimate button | Call Now · (480) 689-5167 | [S5] |
| Disclaimer (verbatim) | Approximate monthly payments shown for illustration, on approved credit through our financing partner (Synchrony). Your actual payment depends on the system you choose, loan term, and credit approval. | [S3] |
| Overlay (price paths only) — **changed** | YOUR ESTIMATE IS READY · Talk to a Viking specialist now · We’ll confirm the right size for your home and go over your options. · Call Now · (480) 689-5167 · See my estimate first | body from the Typeform ending "…to confirm the right size for your home and go over your options." [S4] |
| No-price card (new system, over 2,500 / not sure) — **changed** | Let’s size your system together · Call us and a Viking specialist will go over the right options for your home. | existing heading; body follows [S4] wording |
| No-price card (repair / maintenance / commercial) — **changed** | We’ve got your request · Thanks, we’ve got your info and will be in touch soon. Want to talk now? Give us a call. | [S4] + [NEW] |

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

## Open items (as of the 2026-12-14 correction pass)

1. **Consent wording** — the Typeform terms/"I accept" text is not in the published Typeform definition
   (published version last updated 2026-10-23 has no terms question), so it could not be reused. The consent
   above is new text built from Viking's own Terms section 8. Needs Joel/Viking sign-off.
2. **4.9 rating** — confirmed only in the page's JSON-LD (ratingValue 4.9, ratingCount 485); the rendered
   widget shows "EXCELLENT · Based on 510 reviews" with no numeric rating.

Resolved in this pass: AZ ROC #316534 (verified active, [S5]); 10-year labor warranty (source corrected to
Valerie Saffel 2026-10-22, [S8] — the earlier "10/30" date was wrong).
