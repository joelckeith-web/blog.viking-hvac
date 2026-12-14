'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { siteConfig } from '@/lib/site-config';
import {
  CONTACT_QUESTION,
  CONTACT_SUB_OTHER,
  CONTACT_SUB_PRICE,
  NEED_CHOICES,
  NEED_QUESTION,
  PRIVACY_URL,
  SIZE_CHOICES,
  SIZE_HELPER,
  SIZE_QUESTION,
  SUBMIT_OTHER,
  SUBMIT_PRICE,
  SYSTEM_CHOICES,
  SYSTEM_QUESTION,
  TERMS_URL,
  consentText,
  priceTier,
  type Choice,
  type Need,
} from '@/lib/quote-quiz';
import { PhoneIcon } from './QuoteHeader';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

type StepId = 'need' | 'system' | 'size' | 'contact';

interface Answers {
  need?: Need;
  system?: string;
  size?: string;
}

interface Contact {
  firstName: string;
  phone: string;
  email: string;
  zip: string;
  website: string; // honeypot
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

function stepsFor(need: Need | undefined): StepId[] {
  return need === 'new' ? ['need', 'system', 'size', 'contact'] : need ? ['need', 'contact'] : ['need', 'system', 'size', 'contact'];
}

function push(event: Record<string, unknown>) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(event);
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
  if (!c.firstName.trim()) e.firstName = 'Please enter your first name.';
  if (c.phone.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '').length !== 10) e.phone = 'Please enter a 10-digit phone number.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email.trim())) e.email = 'Please enter a valid email.';
  if (!/^\d{5}$/.test(c.zip.trim())) e.zip = 'Please enter a 5-digit ZIP code.';
  return e;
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
            <span
              aria-hidden="true"
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                on ? 'border-[#E1243B] bg-[#E1243B]' : 'border-[#9AA5B8] group-hover:border-[#004281]'
              }`}
            >
              {on && <span className="h-2 w-2 rounded-full bg-white" />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[17px] font-bold leading-snug text-[#152350]">{c.label}</span>
              {c.hint && <span className="mt-0.5 block text-sm leading-snug text-[#4A5568]">{c.hint}</span>}
            </span>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className="shrink-0 text-[#9AA5B8] group-hover:text-[#004281]">
              <path fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="m9 6 6 6-6 6" />
            </svg>
          </button>
        );
      })}
    </div>
  );
}

function Field({
  id,
  label,
  error,
  ...input
}: { id: string; label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-[#152350]">
        {label}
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

export function QuoteQuiz() {
  const router = useRouter();
  const [answers, setAnswers] = useState<Answers>({});
  const [stepIndex, setStepIndex] = useState(0);
  const [contact, setContact] = useState<Contact>({ firstName: '', phone: '', email: '', zip: '', website: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof Contact, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const started = useRef(false);
  const attribution = useRef<Record<string, string>>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  const advancing = useRef(false);

  const steps = stepsFor(answers.need);
  const step = steps[stepIndex];
  const showsPrice = answers.need === 'new' && !!priceTier(answers.need, answers.size);
  const submitLabel = showsPrice ? SUBMIT_PRICE : SUBMIT_OTHER;

  // Capture where the visitor came from, once.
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
  }, []);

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
  }, [stepIndex]);

  const goTo = useCallback((i: number) => {
    window.history.pushState({ quizStep: i }, '');
    setStepIndex(i);
  }, []);

  const answer = (id: StepId, value: string, nextAnswers: Answers) => {
    if (advancing.current) return;
    advancing.current = true;
    if (!started.current) {
      started.current = true;
      push({ event: 'quiz_start' });
    }
    push({ event: 'quiz_step', quiz_step: id, quiz_step_number: stepIndex + 1, quiz_answer: value });
    setAnswers(nextAnswers);
    // Short pause so the tap registers visually, then advance.
    window.setTimeout(() => {
      advancing.current = false;
      goTo(stepIndex + 1);
    }, 180);
  };

  const back = () => {
    if (stepIndex === 0) return;
    window.history.back();
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const errs = validate(contact);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(first)?.focus();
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
          firstName: contact.firstName.trim(),
          phone: contact.phone,
          email: contact.email.trim(),
          zip: contact.zip.trim(),
          website: contact.website,
          consent: true,
          consentText: consentText(submitLabel),
          attribution: attribution.current,
          test,
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; accepted?: boolean; leadId?: string; test?: boolean; error?: string } | null;
      if (!res.ok || !data?.ok || !data.leadId) {
        setSubmitError(data?.error || 'Something went wrong. Please try again or call us.');
        setSubmitting(false);
        return;
      }

      const tier = priceTier(answers.need, answers.size);
      // accepted:false = the server dropped it as spam; no lead events for it.
      const tracked = data.accepted !== false;
      if (tracked) push({
        event: 'quiz_submit',
        lead_id: data.leadId,
        quiz_need: answers.need,
        quiz_system: answers.system ?? '',
        quiz_size: answers.size ?? '',
        quiz_price_shown: !!tier,
        test_lead: !!data.test,
      });
      if (tracked && typeof window.fbq === 'function') {
        // Test leads (previews, ?test=1) use a custom event so they never count
        // as a Lead in Viking's ad results. eventID = lead id for CAPI dedupe.
        if (data.test) {
          window.fbq('trackCustom', 'QuizTestSubmit', { content_name: 'Viking Quote Quiz' }, { eventID: data.leadId });
        } else {
          window.fbq('track', 'Lead', { content_name: 'Viking Quote Quiz', content_category: answers.need }, { eventID: data.leadId });
        }
      }

      const params = new URLSearchParams({ need: answers.need ?? '' });
      if (answers.need === 'new') {
        if (answers.system && answers.system !== 'not-sure') params.set('category', answers.system);
        if (answers.size) params.set('size', answers.size);
      }
      if (test) params.set('test', '1');
      const base = window.location.pathname.replace(/\/$/, '');
      router.push(`${base}/results?${params}`);
    } catch {
      setSubmitError('Something went wrong. Please try again or call us.');
      setSubmitting(false);
    }
  };

  const progress = Math.round(((stepIndex + 1) / steps.length) * 100);

  return (
    <div className="flex flex-1 flex-col">
      {/* Progress */}
      <div className="h-1.5 w-full bg-[#DDE3EC]" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label="Quiz progress">
        <div className="h-full bg-[#E1243B] transition-[width] duration-300" style={{ width: `${progress}%` }} />
      </div>

      {step === 'need' && (
        <section className="relative overflow-hidden bg-[#021735] text-white">
          <img src="/lp/quote/team-with-vans.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-20" />
          <span aria-hidden="true" className="absolute -bottom-6 -top-6 right-[22px] w-10 -skew-x-[18deg] bg-[#E1243B] sm:right-[12%]" />
          <span aria-hidden="true" className="absolute -bottom-6 -top-6 right-[-34px] w-10 -skew-x-[18deg] bg-[#004281] sm:right-[calc(12%-56px)]" />
          <div className="relative mx-auto max-w-2xl pb-7 pl-5 pr-28 pt-6 sm:pb-10 sm:pl-6 sm:pr-48 sm:pt-10 xl:pr-6">
            <h1 className="text-[30px] font-black leading-[1.12] sm:text-5xl">Get your free HVAC quote</h1>
            <p className="mt-2 text-base text-white/90 sm:text-lg">A few quick taps. Replacing your system? See an estimated monthly payment.</p>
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
            Step {stepIndex + 1} of {steps.length}
          </span>
        </div>

        <div key={step} className="quiz-step">
          {step === 'need' && (
            <>
              <h2 ref={headingRef} tabIndex={-1} className="mb-5 text-2xl font-black leading-tight text-[#152350] outline-none sm:text-3xl">
                {NEED_QUESTION}
              </h2>
              <ChoiceList
                name={NEED_QUESTION}
                choices={NEED_CHOICES}
                selected={answers.need}
                onPick={(id) => answer('need', id, id === 'new' ? { ...answers, need: id } : { need: id })}
              />
            </>
          )}

          {step === 'system' && (
            <>
              <h2 ref={headingRef} tabIndex={-1} className="mb-5 text-2xl font-black leading-tight text-[#152350] outline-none sm:text-3xl">
                {SYSTEM_QUESTION}
              </h2>
              <ChoiceList name={SYSTEM_QUESTION} choices={SYSTEM_CHOICES} selected={answers.system} onPick={(id) => answer('system', id, { ...answers, system: id })} />
            </>
          )}

          {step === 'size' && (
            <>
              <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-black leading-tight text-[#152350] outline-none sm:text-3xl">
                {SIZE_QUESTION}
              </h2>
              <p className="mb-5 mt-1.5 text-[15px] text-[#4A5568]">{SIZE_HELPER}</p>
              <ChoiceList name={SIZE_QUESTION} choices={SIZE_CHOICES} selected={answers.size} onPick={(id) => answer('size', id, { ...answers, size: id })} />
            </>
          )}

          {step === 'contact' && (
            <form id="quote-form" onSubmit={onSubmit} noValidate>
              <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-black leading-tight text-[#152350] outline-none sm:text-3xl">
                {CONTACT_QUESTION}
              </h2>
              <p className="mb-5 mt-1.5 text-[15px] text-[#4A5568]">{showsPrice ? CONTACT_SUB_PRICE : CONTACT_SUB_OTHER}</p>

              <div className="grid gap-4 rounded-2xl border border-[#DDE3EC] bg-white p-5 shadow-[0_8px_24px_rgba(2,23,53,0.08)] sm:p-6">
                <Field id="firstName" label="First name" autoComplete="given-name" value={contact.firstName} error={errors.firstName} maxLength={60}
                  onChange={(e) => { setContact({ ...contact, firstName: e.target.value }); setErrors({ ...errors, firstName: undefined }); }} />
                <Field id="phone" label="Phone" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="(480) 555-0123" value={contact.phone} error={errors.phone}
                  onChange={(e) => { setContact({ ...contact, phone: formatPhone(e.target.value) }); setErrors({ ...errors, phone: undefined }); }} />
                <Field id="email" label="Email" type="email" inputMode="email" autoComplete="email" value={contact.email} error={errors.email} maxLength={120}
                  onChange={(e) => { setContact({ ...contact, email: e.target.value }); setErrors({ ...errors, email: undefined }); }} />
                <Field id="zip" label="ZIP code" inputMode="numeric" autoComplete="postal-code" maxLength={5} value={contact.zip} error={errors.zip}
                  onChange={(e) => { setContact({ ...contact, zip: e.target.value.replace(/\D/g, '').slice(0, 5) }); setErrors({ ...errors, zip: undefined }); }} />

                {/* Honeypot: hidden from people, filled by bots. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="website">Website</label>
                  <input id="website" name="website" tabIndex={-1} autoComplete="off" value={contact.website}
                    onChange={(e) => setContact({ ...contact, website: e.target.value })} />
                </div>

                <p className="text-xs leading-relaxed text-[#4A5568]">
                  {consentText(submitLabel)} See our{' '}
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
                  {submitting ? 'Sending…' : submitLabel}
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
    </div>
  );
}
