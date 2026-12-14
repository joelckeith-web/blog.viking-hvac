'use client';

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { siteConfig } from '@/lib/site-config';
import type { QuoteVariant } from '@/lib/quote-config';
import { CITY_OPTIONS } from '@/lib/quote-cities';
import {
  BIZ_NEED_CHOICES,
  BIZ_NEED_QUESTION,
  CITY_CONTINUE,
  CITY_PLACEHOLDER,
  CITY_QUESTION,
  CONTACT_COPY,
  EMAIL_LABEL,
  EMAIL_OPTIONAL,
  NAME_LABEL,
  NEED_CHOICES,
  NEED_QUESTION,
  PHONE_LABEL,
  PRIVACY_URL,
  PROPERTY_CHOICES,
  PROPERTY_QUESTION,
  REPAIR_QUESTION,
  REPAIR_REQUEST_LABEL,
  REPAIR_SUB,
  SIZE_CHOICES,
  SIZE_HELPER,
  SIZE_HELPER_MAINTENANCE,
  SIZE_QUESTION,
  SYSTEM_CHOICES,
  SYSTEM_QUESTION,
  TERMS_URL,
  ZIP_LABEL,
  consentText,
  contactKind,
  priceTier,
  type Choice,
  type Need,
  type Property,
} from '@/lib/quote-quiz';
import { PhoneIcon } from './QuoteHeader';
import { emptyContext, setContext, track, type QuizContext } from './tracking';

type StepId = 'need' | 'bizNeed' | 'system' | 'size' | 'repair' | 'property' | 'city' | 'contact';

interface Answers {
  need?: Need;
  property?: Property;
  system?: string;
  size?: string;
  city?: string;
}

interface Contact {
  name: string;
  phone: string;
  email: string;
  zip: string;
  website: string; // honeypot
}

export interface QuizHero {
  title: string;
  sub: string;
}

const ATTRIBUTION_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'utm_id',
  'fbclid',
  'gclid',
  'gbraid',
  'wbraid',
] as const;

function initialAnswers(variant: QuoteVariant): Answers {
  if (variant.kind === 'size') return { need: 'new', property: 'residential', size: variant.tons };
  if (variant.kind === 'commercial') return { property: 'commercial' };
  if (variant.kind === 'residential') return { property: 'residential' };
  return {};
}

/** The step list for the current answers (it grows or shrinks as answers change). */
function stepsFor(variant: QuoteVariant, a: Answers, sizePreset: boolean): StepId[] {
  if (sizePreset) return ['system', 'contact'];
  const first: StepId = variant.kind === 'commercial' ? 'bizNeed' : 'need';
  switch (a.need) {
    case 'new':
      return a.property === 'commercial' ? [first, 'contact'] : [first, 'system', 'size', 'contact'];
    case 'repair':
      return [first, 'repair', 'contact'];
    case 'maintenance':
      if (variant.kind === 'commercial') return [first, 'city', 'contact'];
      if (variant.kind === 'residential') return [first, 'size', 'city', 'contact'];
      return [first, 'property', ...(a.property === 'commercial' ? [] : (['size'] as StepId[])), 'city', 'contact'];
    case 'commercial':
      return [first, 'contact'];
    default:
      return variant.kind === 'commercial' ? [first, 'contact'] : [first, 'system', 'size', 'contact'];
  }
}

function formatPhone(raw: string): string {
  let d = raw.replace(/\D/g, '');
  if (d.length === 11 && d.startsWith('1')) d = d.slice(1);
  d = d.slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

function validate(c: Contact): Partial<Record<keyof Contact, string>> {
  const e: Partial<Record<keyof Contact, string>> = {};
  const parts = c.name.trim().split(/\s+/).filter(Boolean);
  if (parts.length < 2) e.name = 'Please enter your first and last name.';
  if (c.phone.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '').length !== 10) e.phone = 'Please enter a 10-digit phone number.';
  if (c.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email.trim())) e.email = 'Please check your email, or leave it blank.';
  if (!/^\d{5}$/.test(c.zip.trim())) e.zip = 'Please enter a 5-digit ZIP code.';
  return e;
}

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className="shrink-0 text-[#9AA5B8] group-hover:text-[#004281]">
      <path fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="m9 6 6 6-6 6" />
    </svg>
  );
}

function RadioDot({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
        on ? 'border-[#E1243B] bg-[#E1243B]' : 'border-[#9AA5B8] group-hover:border-[#004281]'
      }`}
    >
      {on && <span className="h-2 w-2 rounded-full bg-white" />}
    </span>
  );
}

function ChoiceList<T extends string>({
  name,
  choices,
  selected,
  onPick,
}: {
  name: string;
  choices: Choice<T>[];
  selected?: string;
  onPick: (id: T) => void;
}) {
  return (
    <div role="radiogroup" aria-label={name} className="grid gap-3">
      {choices.map((c) => {
        const on = selected === c.id;
        return (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onPick(c.id)}
            className={`group flex min-h-[64px] w-full items-center gap-4 rounded-2xl border-2 bg-white px-5 py-3 text-left transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-[#004281]/30 ${
              on ? 'border-[#E1243B] bg-[#FFF3F4]' : 'border-[#D5DBE5] hover:border-[#004281]'
            }`}
          >
            <RadioDot on={on} />
            <span className="min-w-0 flex-1">
              <span className="block text-[17px] font-bold leading-snug text-[#152350]">{c.label}</span>
              {c.hint && <span className="mt-0.5 block text-sm leading-snug text-[#4A5568]">{c.hint}</span>}
            </span>
            <Chevron />
          </button>
        );
      })}
    </div>
  );
}

/** System types: photo cards, two per row; "Not sure" spans the row. */
function PictureChoices<T extends string>({
  name,
  choices,
  selected,
  onPick,
}: {
  name: string;
  choices: Choice<T>[];
  selected?: string;
  onPick: (id: T) => void;
}) {
  return (
    <div role="radiogroup" aria-label={name} className="grid grid-cols-2 gap-3">
      {choices.map((c) => {
        const on = selected === c.id;
        if (!c.image) {
          return (
            <button
              key={c.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onPick(c.id)}
              className={`group col-span-2 flex min-h-[60px] items-center gap-4 rounded-2xl border-2 bg-white px-5 py-3 text-left transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-[#004281]/30 ${
                on ? 'border-[#E1243B] bg-[#FFF3F4]' : 'border-[#D5DBE5] hover:border-[#004281]'
              }`}
            >
              <RadioDot on={on} />
              <span className="flex-1 text-[17px] font-bold text-[#152350]">{c.label}</span>
              <Chevron />
            </button>
          );
        }
        return (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={c.label}
            onClick={() => onPick(c.id)}
            className={`group flex flex-col overflow-hidden rounded-2xl border-2 bg-white text-left transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-[#004281]/30 ${
              on ? 'border-[#E1243B]' : 'border-[#D5DBE5] hover:border-[#004281]'
            }`}
          >
            <img src={c.image} alt={c.imageAlt ?? ''} width={600} height={450} className="aspect-[4/3] w-full bg-[#F2F4F7] object-cover" />
            <span className={`flex flex-1 items-start gap-2.5 px-3 py-3 sm:px-4 ${on ? 'bg-[#FFF3F4]' : ''}`}>
              <RadioDot on={on} />
              <span className="text-[15px] font-bold leading-snug text-[#152350] sm:text-base">{c.label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function Field({
  id,
  label,
  note,
  error,
  ...input
}: { id: string; label: string; note?: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-[#152350]">
        {label} {note && <span className="font-semibold text-[#4A5568]">{note}</span>}
      </label>
      <input
        id={id}
        name={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`h-14 w-full rounded-xl border-2 bg-white px-4 text-[17px] text-[#152350] placeholder:text-[#8A94A6] focus:outline-none focus:ring-4 focus:ring-[#004281]/20 ${
          error ? 'border-[#C41018]' : 'border-[#D5DBE5] focus:border-[#004281]'
        }`}
        {...input}
      />
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-sm font-semibold text-[#C41018]">
          {error}
        </p>
      )}
    </div>
  );
}

const H2 = 'mb-5 text-2xl font-black leading-tight text-[#152350] outline-none sm:text-3xl';

/**
 * Step total for the counter, or null while the path can still change length
 * (need not chosen yet; main-quiz maintenance before home-or-business).
 */
function fixedTotal(variant: QuoteVariant, a: Answers, sizePreset: boolean): number | null {
  if (sizePreset) return stepsFor(variant, a, true).length;
  if (!a.need) return null;
  if (a.need === 'maintenance' && variant.kind === 'default' && !a.property) return null;
  return stepsFor(variant, a, false).length;
}

export function QuoteQuiz({
  variant,
  hero,
  newSystemFooter,
}: {
  variant: QuoteVariant;
  hero: QuizHero;
  /** Rendered under the quiz only while the answers are on the new-system path (size pages: financing). */
  newSystemFooter?: React.ReactNode;
}) {
  const router = useRouter();
  const [sizePreset, setSizePreset] = useState(variant.kind === 'size');
  const [answers, setAnswers] = useState<Answers>(() => initialAnswers(variant));
  const [stepIndex, setStepIndex] = useState(0);
  const [cityDraft, setCityDraft] = useState('');
  const [cityError, setCityError] = useState<string | null>(null);
  const [contact, setContact] = useState<Contact>({ name: '', phone: '', email: '', zip: '', website: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof Contact, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const started = useRef(false);
  const advancing = useRef(false);
  const attribution = useRef<Record<string, string>>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const steps = stepsFor(variant, answers, sizePreset);
  const step = steps[Math.min(stepIndex, steps.length - 1)];
  const kind = contactKind(answers.need, answers.size, answers.property);
  const copy = CONTACT_COPY[kind];

  const ctxFor = useCallback(
    (a: Answers): QuizContext => ({
      ...emptyContext(variant.id),
      need: a.need ?? '',
      property: a.property ?? (a.need === 'commercial' ? 'commercial' : ''),
      system: a.system ?? '',
      size: a.size ?? '',
      city: a.city ?? '',
    }),
    [variant.id]
  );

  // Attribution + the tracking context, once.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const a: Record<string, string> = {};
    for (const k of ATTRIBUTION_KEYS) {
      const v = q.get(k);
      if (v) a[k] = v.slice(0, 300);
    }
    a.landing_url = window.location.href.slice(0, 1000);
    if (document.referrer) a.referrer = document.referrer.slice(0, 500);
    attribution.current = a;
    setContext(ctxFor(initialAnswers(variant)));
  }, [ctxFor, variant]);

  // Browser/phone Back walks the quiz instead of leaving the page.
  useEffect(() => {
    const onPop = (e: PopStateEvent) => {
      const i = typeof e.state?.quizStep === 'number' ? e.state.quizStep : 0;
      setStepIndex(i);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Move focus to the new question for keyboard and screen-reader users.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [stepIndex, sizePreset]);

  const goTo = useCallback((i: number) => {
    window.history.pushState({ quizStep: i }, '');
    setStepIndex(i);
  }, []);

  const answer = (id: StepId, value: string, next: Answers) => {
    if (advancing.current) return;
    advancing.current = true;
    setContext(ctxFor(next));
    if (!started.current) {
      started.current = true;
      track('quiz_start');
    }
    track('quiz_step', { step_name: id, step_number: stepIndex + 1, step_answer: value });
    setAnswers(next);
    window.setTimeout(() => {
      advancing.current = false;
      goTo(stepIndex + 1);
    }, 180);
  };

  const back = () => {
    if (stepIndex === 0) return;
    window.history.back();
  };

  /** Size pages: "Need something else?" drops the preset and starts the full quiz. */
  const startFullQuiz = () => {
    setSizePreset(false);
    setAnswers({});
    setStepIndex(0);
    setContext(ctxFor({}));
    window.history.replaceState({ quizStep: 0 }, '');
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const errs = validate(contact);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    setSubmitting(true);
    setSubmitError(null);
    try {
      const test = new URLSearchParams(window.location.search).get('test') === '1';
      const res = await fetch('/api/lp/quote-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...answers,
          name: contact.name.trim(),
          phone: contact.phone,
          email: contact.email.trim(),
          zip: contact.zip.trim(),
          website: contact.website,
          consent: true,
          consentText: consentText(copy.submit),
          variant: variant.id,
          attribution: attribution.current,
          test,
        }),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; accepted?: boolean; leadId?: string; test?: boolean; error?: string }
        | null;
      if (!res.ok || !data?.ok || !data.leadId) {
        setSubmitError(data?.error || 'Something went wrong. Please try again or call us.');
        setSubmitting(false);
        return;
      }

      // accepted:false = the server dropped it as spam; no lead events for it.
      if (data.accepted !== false) {
        track('quiz_submit', { lead_id: data.leadId, price_shown: kind === 'priced', test_lead: !!data.test });
        if (typeof window.fbq === 'function') {
          // Test leads (previews, ?test=1) use a custom event so they never count
          // as a Lead in Viking's ad results. eventID = lead id for CAPI dedupe.
          if (data.test) {
            window.fbq('trackCustom', 'QuizTestSubmit', { content_name: 'Viking Quote Quiz', lp_variant: variant.id }, { eventID: data.leadId });
          } else {
            window.fbq('track', 'Lead', { content_name: 'Viking Quote Quiz', content_category: answers.need, lp_variant: variant.id }, { eventID: data.leadId });
          }
        }
      }

      const params = new URLSearchParams({ need: answers.need ?? '' });
      if (answers.property) params.set('property', answers.property);
      // "not-sure" is passed too, so results events report system=not-sure consistently.
      if (answers.system) params.set('category', answers.system);
      if (answers.size) params.set('size', answers.size);
      if (answers.city) params.set('city', answers.city);
      params.set('v', variant.id);
      if (test) params.set('test', '1');
      const base = window.location.pathname.startsWith('/lp/') ? '/lp/quote/results' : '/quote/results';
      router.push(`${base}?${params}`);
    } catch {
      setSubmitError('Something went wrong. Please try again or call us.');
      setSubmitting(false);
    }
  };

  const progress = Math.round(((stepIndex + 1) / steps.length) * 100);
  const firstStep = stepIndex === 0;
  const total = fixedTotal(variant, answers, sizePreset);

  return (
    <div className="flex flex-1 flex-col">
      <div className="h-1.5 w-full bg-[#DDE3EC]" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label="Quiz progress">
        <div className="h-full bg-[#E1243B] transition-[width] duration-300" style={{ width: `${progress}%` }} />
      </div>

      {firstStep && (
        <section className="relative overflow-hidden bg-[#021735] text-white">
          <img src="/lp/quote/team-with-vans.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-20" />
          <span aria-hidden="true" className="absolute -bottom-6 -top-6 right-[22px] w-10 -skew-x-[18deg] bg-[#E1243B] sm:right-[12%]" />
          <span aria-hidden="true" className="absolute -bottom-6 -top-6 right-[-34px] w-10 -skew-x-[18deg] bg-[#004281] sm:right-[calc(12%-56px)]" />
          <div className="relative mx-auto max-w-2xl pb-7 pl-5 pr-28 pt-6 sm:pb-10 sm:pl-6 sm:pr-48 sm:pt-10 xl:pr-6">
            <h1 className="text-[30px] font-black leading-[1.12] sm:text-5xl">{hero.title}</h1>
            <p className="mt-2 text-base text-white/90 sm:text-lg">{hero.sub}</p>
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold">
              <span className="inline-flex items-center gap-1.5">
                <span className="text-[#FBBC04]" aria-hidden="true">★★★★★</span> 4.9 · 500+ Google reviews
              </span>
              <span className="text-white/85">Family-owned since 2016</span>
              <span className="text-white/85">{siteConfig.license}</span>
            </p>
          </div>
        </section>
      )}

      <div className="mx-auto w-full max-w-2xl flex-1 px-4 pb-12 pt-5 sm:px-6 sm:pt-8">
        <div className="mb-3 flex h-9 items-center justify-between">
          {stepIndex > 0 ? (
            <button type="button" onClick={back} className="-ml-2 inline-flex h-9 items-center gap-1 rounded-full px-2 text-[15px] font-bold text-[#004281] hover:bg-[#E8EEF6]">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="m15 6-6 6 6 6" />
              </svg>
              Back
            </button>
          ) : (
            <span />
          )}
          <span className="text-sm font-semibold text-[#4A5568]">
            Step {stepIndex + 1}
            {total !== null && ` of ${total}`}
          </span>
        </div>

        <div key={`${step}-${sizePreset}`} className="quiz-step">
          {step === 'need' && (
            <>
              <h2 ref={headingRef} tabIndex={-1} className={H2}>{NEED_QUESTION}</h2>
              <ChoiceList
                name={NEED_QUESTION}
                choices={variant.kind === 'residential' ? NEED_CHOICES.filter((c) => c.id !== 'commercial') : NEED_CHOICES}
                selected={answers.need}
                onPick={(id) =>
                  answer('need', id, {
                    need: id,
                    property: id === 'commercial' ? 'commercial' : variant.kind === 'residential' || id !== 'maintenance' ? 'residential' : undefined,
                  })
                }
              />
            </>
          )}

          {step === 'bizNeed' && (
            <>
              <h2 ref={headingRef} tabIndex={-1} className={H2}>{BIZ_NEED_QUESTION}</h2>
              <ChoiceList name={BIZ_NEED_QUESTION} choices={BIZ_NEED_CHOICES} selected={answers.need} onPick={(id) => answer('bizNeed', id, { need: id, property: 'commercial' })} />
            </>
          )}

          {step === 'system' && (
            <>
              <h2 ref={headingRef} tabIndex={-1} className={H2}>{SYSTEM_QUESTION}</h2>
              <PictureChoices name={SYSTEM_QUESTION} choices={SYSTEM_CHOICES} selected={answers.system} onPick={(id) => answer('system', id, { ...answers, system: id })} />
              {sizePreset && (
                <p className="mt-5 text-center text-[15px] text-[#4A5568]">
                  Need a repair or tune-up instead?{' '}
                  <button type="button" onClick={startFullQuiz} className="font-bold text-[#004281] underline">
                    Start here
                  </button>
                </p>
              )}
            </>
          )}

          {step === 'size' && (
            <>
              <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-black leading-tight text-[#152350] outline-none sm:text-3xl">{SIZE_QUESTION}</h2>
              <p className="mb-5 mt-1.5 text-[15px] text-[#4A5568]">{answers.need === 'maintenance' ? SIZE_HELPER_MAINTENANCE : SIZE_HELPER}</p>
              <ChoiceList name={SIZE_QUESTION} choices={SIZE_CHOICES} selected={answers.size} onPick={(id) => answer('size', id, { ...answers, size: id })} />
            </>
          )}

          {step === 'property' && (
            <>
              <h2 ref={headingRef} tabIndex={-1} className={H2}>{PROPERTY_QUESTION}</h2>
              <ChoiceList
                name={PROPERTY_QUESTION}
                choices={PROPERTY_CHOICES}
                selected={answers.property}
                onPick={(id) => answer('property', id, { need: answers.need, property: id })}
              />
            </>
          )}

          {step === 'repair' && (
            <>
              <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-black leading-tight text-[#152350] outline-none sm:text-3xl">{REPAIR_QUESTION}</h2>
              <p className="mb-5 mt-1.5 text-[15px] text-[#4A5568]">{REPAIR_SUB}</p>
              {/* Two equal buttons: same size, same weight. Side by side from sm up, stacked on phones. */}
              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  data-track-event="repair_call_click"
                  data-cta="repair-step"
                  className="flex h-16 items-center justify-center gap-2 rounded-full bg-[#E1243B] px-4 text-lg font-black text-white transition-colors hover:bg-[#B81C30]"
                >
                  <PhoneIcon size={20} /> Call {siteConfig.phone}
                </a>
                <button
                  type="button"
                  data-track-event="repair_request_click"
                  data-cta="repair-step"
                  onClick={() => answer('repair', 'request', answers)}
                  className="flex h-16 items-center justify-center gap-2 rounded-full bg-[#E1243B] px-4 text-lg font-black text-white transition-colors hover:bg-[#B81C30]"
                >
                  {REPAIR_REQUEST_LABEL}
                </button>
              </div>
            </>
          )}

          {step === 'city' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const city = cityDraft || answers.city;
                if (!city) {
                  setCityError('Please choose your city.');
                  return;
                }
                setCityError(null);
                answer('city', city, { ...answers, city });
              }}
            >
              <h2 ref={headingRef} tabIndex={-1} className={H2}>
                <label htmlFor="city">{CITY_QUESTION}</label>
              </h2>
              <select
                id="city"
                value={cityDraft || answers.city || ''}
                onChange={(e) => {
                  setCityDraft(e.target.value);
                  setCityError(null);
                }}
                aria-invalid={!!cityError}
                className={`h-16 w-full rounded-2xl border-2 bg-white px-4 text-[17px] font-bold text-[#152350] focus:outline-none focus:ring-4 focus:ring-[#004281]/20 ${
                  cityError ? 'border-[#C41018]' : 'border-[#D5DBE5] focus:border-[#004281]'
                }`}
              >
                <option value="" disabled>
                  {CITY_PLACEHOLDER}
                </option>
                {CITY_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              {cityError && <p className="mt-1.5 text-sm font-semibold text-[#C41018]">{cityError}</p>}
              <button
                type="submit"
                className="mt-5 flex h-14 w-full items-center justify-center rounded-full bg-[#E1243B] text-lg font-black text-white transition-colors hover:bg-[#B81C30]"
              >
                {CITY_CONTINUE}
              </button>
            </form>
          )}

          {step === 'contact' && (
            <form id="quote-form" onSubmit={onSubmit} noValidate>
              <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-black leading-tight text-[#152350] outline-none sm:text-3xl">
                {copy.question}
              </h2>
              <p className="mb-5 mt-1.5 text-[15px] text-[#4A5568]">{copy.sub}</p>

              <div className="grid gap-4 rounded-2xl border border-[#DDE3EC] bg-white p-5 shadow-[0_8px_24px_rgba(2,23,53,0.08)] sm:p-6">
                <Field id="name" label={NAME_LABEL} autoComplete="name" value={contact.name} error={errors.name} maxLength={100}
                  onChange={(e) => { setContact({ ...contact, name: e.target.value }); setErrors({ ...errors, name: undefined }); }} />
                <Field id="phone" label={PHONE_LABEL} type="tel" inputMode="tel" autoComplete="tel-national" placeholder="(480) 555-0123" value={contact.phone} error={errors.phone}
                  onChange={(e) => { setContact({ ...contact, phone: formatPhone(e.target.value) }); setErrors({ ...errors, phone: undefined }); }} />
                <Field id="email" label={EMAIL_LABEL} note={EMAIL_OPTIONAL} type="email" inputMode="email" autoComplete="email" value={contact.email} error={errors.email} maxLength={120}
                  onChange={(e) => { setContact({ ...contact, email: e.target.value }); setErrors({ ...errors, email: undefined }); }} />
                <Field id="zip" label={ZIP_LABEL} inputMode="numeric" autoComplete="postal-code" maxLength={5} value={contact.zip} error={errors.zip}
                  onChange={(e) => { setContact({ ...contact, zip: e.target.value.replace(/\D/g, '').slice(0, 5) }); setErrors({ ...errors, zip: undefined }); }} />

                {/* Honeypot: hidden from people, filled by bots. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="website">Website</label>
                  <input id="website" name="website" tabIndex={-1} autoComplete="off" value={contact.website}
                    onChange={(e) => setContact({ ...contact, website: e.target.value })} />
                </div>

                <p className="text-xs leading-relaxed text-[#4A5568]">
                  {consentText(copy.submit)} See our{' '}
                  <a href={TERMS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#004281] underline">Terms</a> and{' '}
                  <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#004281] underline">Privacy Policy</a>.
                </p>

                {submitError && (
                  <p role="alert" className="rounded-xl bg-[#FFF3F4] px-4 py-3 text-sm font-semibold text-[#C41018]">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex h-14 w-full items-center justify-center rounded-full bg-[#E1243B] text-lg font-black text-white shadow-[0_10px_24px_rgba(225,36,59,0.3)] transition-colors hover:bg-[#B81C30] disabled:opacity-60"
                >
                  {submitting ? 'Sending…' : copy.submit}
                </button>
              </div>

              <p className="mt-5 text-center text-[15px] text-[#4A5568]">
                Rather talk now?{' '}
                <a href={`tel:${siteConfig.phoneRaw}`} data-cta="form-call" className="inline-flex items-center gap-1 font-bold text-[#004281] underline">
                  <PhoneIcon size={15} /> {siteConfig.phone}
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
      {newSystemFooter && (sizePreset || answers.need === 'new') ? newSystemFooter : null}
    </div>
  );
}
