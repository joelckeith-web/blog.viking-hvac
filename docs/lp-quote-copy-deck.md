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

## v2 (Joel's review, 2026-12-14): new and changed copy

Everything in this section supersedes older rows below where they overlap (contact step, overlay,
system-type choices, results order). Sources added for v2:

- **[S9] Viking Dec 2026 maintenance email** (Mailchimp; text at ASP-Codex/viking-dec-2026-email/dec_pma_text.md):
  "on our maintenance plan, $179.90 per unit"; "Our maintenance plan covers seasonal check-ups, priority
  scheduling and a discount on repairs, so small issues get caught before they turn into big ones."; the three
  "How it works" items; "Each unit is priced separately."
- **[S10] Cody, Jan 2027 Stroll offer** (Gmail thread 1a17ec5bdf3fe00a, 2026-11-24; ad files in
  ASP-Codex/viking-stroll-2027-01): "Have your Cooling and Heating system's maintenance covered all year for only
  $179.90"; ad fine print "Maintenance plan: one year of maintenance on your home's cooling and heating system,
  including bi-annual checks and tune-ups with basic coil cleaning. Repairs not included."
- **[S11] viking-hvac.com/financing/** (checked 2026-12-14): "Financing available on approved credit",
  "Convenient monthly payments to fit your budget", "Quick credit decisions", "Finance new installations, services,
  and repairs", "Pay off your loan anytime with no penalty"; "Apply Today!" links to
  https://www.synchrony.com/mmc/S6230864807.
- **[S12] viking-hvac.com/location-sitemap.xml** (checked 2026-12-14): 35 location pages → city list.
- **[S13] viking-hvac.com/install/** (checked 2026-12-14): "Expert Heating, Cooling, and Air Quality Services for
  Residential & Commercial Clients".
- **[IMG] Product photos** (downloaded 2026-12-14, resized to 600×450 webp in public/lp/quote/systems/; Viking is a
  Trane dealer and Mitsubishi Diamond Contractor per [S7] and /contact-us/):
  - heat-pump-system.webp — Mitsubishi Electric outdoor heat pump, cropped from
    https://dw2p0k56b2hr9.cloudfront.net/large_Outdoor_Lifestyle_One_c712fd8fed.jpg (shown on mitsubishicomfort.com,
    alt "Outdoor heat pump installed in back of home").
  - gas-furnace-ac.webp — Trane furnace https://live-trane-headless-cms.pantheonsite.io/wp-content/uploads/2022/03/furnace-product-category.png
    (trane.com/residential/en/products/furnaces/) + Trane outdoor unit
    https://live-trane-headless-cms.pantheonsite.io/wp-content/uploads/2022/01/XR17-XR16-XR14-XR13_AC-HP-3-2.png
    (trane.com/residential/en/products/air-conditioners/), side by side.
  - gas-package.webp — Trane XL15c gas/electric packaged system
    https://live-trane-headless-cms.pantheonsite.io/wp-content/uploads/2022/03/XL15c-gas-electric-packaged-system-category-1.png
    (trane.com/residential/en/products/packaged-systems/gas-electric-packaged-systems/).
  - heat-pump-package.webp — Trane packaged unit
    https://live-trane-headless-cms.pantheonsite.io/wp-content/uploads/2022/03/gas-electric-packaged-system-product-category.png,
    the image Trane itself shows on trane.com/residential/en/products/packaged-systems/heat-pump-packaged-systems/
    (its file name says gas-electric; Trane uses it for the heat pump package page).
  - synchrony-white.png — Synchrony logo, copied from the QC Mechanical site build (qc-mechanical-site/public/img).

### Quiz flows (v2)

| Path | Steps |
|---|---|
| Main `/quote`, new system | What can we help you with? → How do you heat and cool your home? (picture cards) → About how big is your home? → contact |
| Main, repair | What can we help you with? → How would you like to get help? (two equal buttons) → contact (only via "Request service") |
| Main, maintenance | What can we help you with? → Is this for a home or a business? → (home) About how big is your home? → What city is the property in? → contact. Business skips the size question. |
| Main, commercial property | What can we help you with? → contact |
| `/quote/residential` | Same as main without the "Commercial property" choice; maintenance skips the home-or-business question. |
| `/quote/commercial` | What does your business need? → new: contact · repair: two-button step → contact · maintenance: city → contact |
| `/quote/2-ton` … `/quote/5-ton` (also 2-5-ton, 3-5-ton) | Size and "new system" preselected: How do you heat and cool your home? → contact. "Need a repair or tune-up instead? Start here" restarts the full quiz. |

### Quiz copy (v2)

| Element | Copy | Source |
|---|---|---|
| Commercial LP step 1 | What does your business need? — New system or replacement · Repair · Maintenance or tune-up | Typeform Q1 choices [S4] |
| Repair step | How would you like to get help? · Call us now, or send a request and we’ll reach out. · buttons: Call (480) 689-5167 · Request service | [NEW]; phone [S5] |
| Property step | Is this for a home or a business? — Home (residential) · Business (commercial) | Typeform Q2 [S4], reworded |
| Size helper (maintenance) | An estimate is fine. | Typeform Q3 description [S4], first sentence |
| City step | What city is the property in? · Choose your city · (35 cities A–Z) + Other · Continue · error: Please choose your city. | [S12] |
| System picture cards | Labels unchanged; photos per [IMG]; "Not sure" stays a plain choice | [IMG] |
| Size LP link | Need a repair or tune-up instead? Start here | [NEW] |
| Contact heading (priced) | Your estimate is ready. Where can we reach you? · See it on the next screen. · button: See my estimate | [NEW] |
| Contact heading (new system, no price) | Almost done. Where can we reach you? · A Viking specialist will help you find the right system. · button: Send my request | [NEW] |
| Contact heading (repair) | Where can we reach you about your repair? · Tell us how to reach you and we’ll be in touch. · button: Request service | [NEW]; "will be in touch" = Typeform ending [S4] |
| Contact heading (home maintenance) | Almost done. Where can we reach you? · Our maintenance plan details are on the next screen. · button: See the plan | [NEW] |
| Contact heading (commercial) | Where can we reach you about your business? · Tell us how to reach you and we’ll be in touch. · button: Send my request | [NEW] |
| Fields | Full name · Phone · Email (optional) · ZIP code | One name field (fewer fields); email optional per Joel |
| Field errors | Please enter your first and last name. · Please enter a 10-digit phone number. · Please check your email, or leave it blank. · Please enter a 5-digit ZIP code. | [NEW] |
| Consent | Unchanged text; the quoted button name follows the path’s button | prior AIM pass |

### Landing-page headlines (v2)

| Page | H1 · sub | Source |
|---|---|---|
| `/quote` | Get your free HVAC quote · A few quick taps. Replacing your system? See an estimated monthly payment. | unchanged |
| `/quote/residential` | Get your free HVAC quote · Replacing your home’s system? See an estimated monthly payment in a few quick taps. | [NEW]; monthly estimate [S2] |
| `/quote/commercial` | Heating and cooling for your business · Expert heating, cooling, and air quality services for residential and commercial clients. Tell us what you need. | [S13] |
| `/quote/{n}-ton` | A new {n}-ton system for about ${monthly}/month · On approved credit through Synchrony. Typical for homes {range}. Two quick questions to see your estimate. (2-ton $120, 2.5 $122, 3 $126, 3.5 $138, 4 $141, 5 $147; ranges = size buckets) | [S2], [S3] |
| Titles | Free HVAC Quote \| Viking HVAC · New {n}-Ton System Estimate \| Viking HVAC · Commercial HVAC Quote \| Viking HVAC | [NEW] |

All landing pages are noindex.

### Results (v2)

| Element | Copy | Source |
|---|---|---|
| Priced path order | Estimate first (no popup), then financing, then team/credibility, cards, reviews, photos | Joel |
| Priced intro | YOUR NEW SYSTEM ESTIMATE · Your new {system} / Your estimate for a home your size · Thanks, we’ve got your info. A Viking specialist will call you shortly. | existing [S4] |
| Monthly hero | About · ${monthly}/month · on approved credit through Synchrony (big number) | [S2], [S3] |
| Full price | "${price} installed system price" — renders only when lib/quote-options.ts has a totalPrice | data pending |
| Good/better/best | GOOD · BETTER · BEST cards (photo, {tons}-ton {brand model}, efficiency, monthly, price, Call Now) — render only when a size has exactly 3 options in lib/quote-options.ts; today none, so the single estimate shows | data pending (Mike) |
| Callout (after 8 s on screen or scrolling past; dismissible) | Let’s confirm this estimate fits your home · We’ll confirm the right size for your home and go over your options. · Call Now · (480) 689-5167 | Joel; body = Typeform ending wording [S4] |
| Old overlay | Removed | Joel |
| Financing band (priced, new-system no-price, and size LPs) | FINANCING AVAILABLE ON APPROVED CREDIT · A new system, on a budget that works · Spread the cost of a new system over time through our financing partner, Synchrony. · 4 bullets · Finance through Synchrony · Apply online, or call and we’ll walk you through your options. · Apply with Synchrony · Call (480) 689-5167 · See financing details · FINANCING_DISCLAIMER | [S11]; [S3]; "walk you through your options" = [S9] phrasing; H2 [NEW] (QC section model) |
| Home maintenance results | MAINTENANCE PLAN · $179.90 · per unit · Have your cooling and heating system’s maintenance covered all year for only $179.90 · Call (480) 689-5167 · body + How it works (3 items) · fine print "One year of maintenance on your home’s cooling and heating system, including bi-annual checks and tune-ups with basic coil cleaning. Repairs not included. Each unit is priced separately." | [S9], [S10] |
| Checkout slot | `MaintenanceCheckoutSlot` in components/landing/quote/MaintenancePlan.tsx; hidden (`MAINTENANCE_CHECKOUT_ENABLED = false`); no payment built | Joel |
| Office note | "Our office will reach out in a few moments." — built, OFF (`SHOW_OFFICE_CALLBACK_NOTE = false` in lib/quote-config.ts) | **pending Viking sign-off** that they call within ~60 s |

### G/B/B data shape (lib/quote-options.ts)

`QUOTE_OPTIONS[systemSlug][tons] = [good, better, best]`, where systemSlug is `heat-pump-system`,
`gas-furnace-ac`, `gas-package`, `heat-pump-package` or `any` (fallback for "Not sure"), tons is `2`…`5`, and each
option is `{ level: 'good'|'better'|'best', brand?, model?, efficiency?, image?, totalPrice?, monthly }`.
`monthly` is required; the rest render only when present. Fewer than three options → the single estimate from
`QUOTE_TIERS`.

### Lead email (v2)

Adds: Name, First name, Last name (split from Full name), Email "(not given)" when blank, Property, Home size
(new system and home maintenance), City, "Shown on results page: Maintenance plan offer ($179.90 per unit)" for
home maintenance, and "Landing page (lp_variant)". Subject uses the full name. Reply-To is set only when an email
was given.

### Tracking (v2)

See ASP-Codex/viking-native-quiz-2026-12-14/gtm-spec.md. Events: quiz_start, quiz_step, quiz_submit (lead_id),
quiz_results_view, results_call_click (cta_location: header-call, estimate, callout, financing, hero,
maintenance-plan, contact-card, bottom-card), financing_click, repair_call_click, repair_request_click, call_click;
all carry lp_variant, need, property, system, size, city. Meta: Lead (eventID = lead id; test → QuizTestSubmit),
ViewContent on results, Contact on any tel: click.


## v1 tables (superseded rows marked)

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
| Question (superseded by v2 contact headings) | Last step: where can we reach you? | [NEW] |
| Sub (price path) | Your estimate is on the next screen. | [NEW] |
| Sub (no-price paths) | A Viking specialist will reach out about your request. | [NEW] |
| Labels (superseded: v2 = Full name · Phone · Email (optional) · ZIP code) | First name · Phone · Email · ZIP code | Typeform contact fields + ZIP question [S4] |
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
| Sub (no price: over 2,500 / not sure / repair / maintenance / commercial) — **changed** | Thanks, we’ve got your info and will be in touch. Want to talk now? Give us a call. | Typeform ending "Thanks! We've got your info and will be in touch." [S4] + [NEW]. "Call you shortly" stays only on the priced path. |
| Hero button (no price only) — **changed** | Call Now · (480) 689-5167 | [S5] |
| Chips — **changed** | Champion Authorized Dealer · Mitsubishi Diamond Contractor & Trane Dealer · Day & Night Dealer · AZ ROC #316534 | /contact-us/ [S1]; [S7]; [S5] |
| Stat band (new system) | 500+ Google reviews (**changed** from 480+) · 24/7 Emergency service · 2016 Family-owned since · 10-yr Labor warranty | [S1] / [S1] / [S1] / [S8] |
| Stat band, 4th stat on repair / maintenance / commercial — **changed** | 29+ Cities served | "29+ Cities Served" on /contact-us/ [S1] |
| Card (all paths) — **changed** | Family-owned since 2016 — Owned and run by Nikki and Kelly Bridge, right here in the Valley. | 2016 [S1]; owners [S5] (Nikki Bridge and Kelly Dean Bridge are the LLC members on the ROC record) |
| Card (new system only) — **changed** | 10-year labor warranty — We offer a 10-year labor warranty, so the work is covered long after the install. | [S8] |
| Card (new system only) | Financing on approved credit — Spread the cost of a new system over time through our financing partner, Synchrony. | [S3] |
| Card (repair / maintenance / commercial) — **changed** | 24/7 emergency service — AC out at night or on a weekend? Call us any time. | /about-us/ "24/7 emergency service" [S1] |
| Card (repair / maintenance / commercial) — **changed** | 29+ cities served — We serve 29+ cities across the Valley from our Chandler office. | /contact-us/ "29+ Cities Served" [S1]; Chandler address [S5] |
| Reviews H2 — **changed** | Residential paths: What Valley homeowners say · commercial: What our customers say | existing / [NEW] |
| Reviews line | 4.9 stars · 500+ Google reviews | [S1] |
| Reviews — **changed** | Latasha S. · T.J. A. · Davina — each "Google review · Dec 2026", word for word | [S6] |
| Contact card — **changed** | Viking Heating and Air Conditioning · 3225 N Arizona Ave, Suite C-12, Chandler, AZ 85225 · 24/7 emergency service · AZ ROC #316534 | [S5]; [S1] |
| Estimate eyebrow | YOUR NEW SYSTEM ESTIMATE (new system only) | existing |
| Estimate H2 | Your new {system type} / For a home your size (**changed**: keeps "AC" capitalized; was "gas furnace and ac") | existing |
| Estimate card — **changed** | TYPICAL SYSTEM FOR A HOME YOUR SIZE · {2–5}-ton {system} · Sized for homes up to {N} sq ft · About / ${monthly} a month / on approved credit through Synchrony (reads "About $126 a month on approved credit through Synchrony") | [S2], [S3] |
| Estimate bullets — **changed** | Installed by our certified technicians · 10-year labor warranty · We confirm the right size before you commit | /install/ "Our certified technicians install your new HVAC system" [S1] · [S8] · /install/ Manual J + "Free written estimate before any commitment." and /residential/hvac-installation/ "Manual J load calculation as part of every installation quote" [S1] |
| Estimate button | Call Now · (480) 689-5167 | [S5] |
| Disclaimer (verbatim) | Approximate monthly payments shown for illustration, on approved credit through our financing partner (Synchrony). Your actual payment depends on the system you choose, loan term, and credit approval. | [S3] |
| Overlay (REMOVED in v2) | YOUR ESTIMATE IS READY · Talk to a Viking specialist now · We’ll confirm the right size for your home and go over your options. · Call Now · (480) 689-5167 · See my estimate first | body from the Typeform ending "…to confirm the right size for your home and go over your options." [S4] |
| No-price card (new system, over 2,500 / not sure) — **changed** | Let’s size your system together · Call us and a Viking specialist will go over the right options for your home. | existing heading; body follows [S4] wording |
| No-price card (repair / maintenance / commercial) — **changed** | We’ve got your request · If it can’t wait, call us now. | [S4] + [NEW] |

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

## Open items (v2, 2026-12-14)

- G/B/B options and full system prices: waiting on Mike's data (lib/quote-options.ts is empty by design).
- "Our office will reach out in a few moments.": built behind SHOW_OFFICE_CALLBACK_NOTE (off) until Viking confirms
  they call within about a minute.
- Maintenance checkout: slot only; no payment built.
- Product photos are manufacturer images (Trane, Mitsubishi Electric) used as dealer references; Viking/Joel to
  confirm they are fine to use on ads landing pages.

## Open items (as of the 2026-12-14 correction pass)

1. **Consent wording** — the Typeform terms/"I accept" text is not in the published Typeform definition
   (published version last updated 2026-10-23 has no terms question), so it could not be reused. The consent
   above is new text built from Viking's own Terms section 8. Needs Joel/Viking sign-off.
2. **4.9 rating** — confirmed only in the page's JSON-LD (ratingValue 4.9, ratingCount 485); the rendered
   widget shows "EXCELLENT · Based on 510 reviews" with no numeric rating.

Resolved in this pass: AZ ROC #316534 (verified active, [S5]); 10-year labor warranty (source corrected to
Valerie Saffel 2026-10-22, [S8] — the earlier "10/30" date was wrong).
