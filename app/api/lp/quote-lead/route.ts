import { randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import {
  BIZ_NEED_CHOICES,
  NEEDS,
  NEED_CHOICES,
  PROPERTIES,
  SIZE_CHOICES,
  SIZE_IDS,
  SYSTEM_CHOICES,
  SYSTEM_IDS,
  labelFor,
  priceTier,
  type Need,
  type Property,
} from '@/lib/quote-quiz';
import { CITY_OPTIONS } from '@/lib/quote-cities';
import { DEFAULT_VARIANT, QUOTE_VARIANTS } from '@/lib/quote-config';

// Lead endpoint for the native quote quiz (lp.viking-hvac.com/quote).
// Production leads email Viking's office; previews, local runs and ?test=1
// submissions go to ASP only, so test runs never reach Viking.

const VIKING_TO = ['info@viking-hvac.com', 'nikki@viking-hvac.com'];
const TEST_TO = ['joel.keith@aspbranding.com'];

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
  'landing_url',
  'referrer',
];

// ── Rate limiting (per serverless instance; same approach as careers) ──
const rateLimit = new Map<string, { count: number; resetAt: number }>();
// Production: 5 submissions per IP per 10 minutes. Previews and local runs
// (which only ever email ASP) allow more so test walks can cover every path.
const RATE_LIMIT_MAX = process.env.VERCEL_ENV === 'production' ? 5 : 200;
const RATE_LIMIT_WINDOW = 10 * 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimit.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimit.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT_MAX;
}

function str(v: unknown, max: number): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function fail(error: string, status = 400) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
  if (isRateLimited(ip)) {
    return fail('Too many requests. Please call us instead.', 429);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return fail('Bad request.');
  }

  const leadId = randomUUID();
  const isProd = process.env.VERCEL_ENV === 'production';
  const test = !isProd || body.test === true;

  // Honeypot: bots fill the hidden field. Answer as if it worked, send nothing.
  // accepted:false tells our own page to skip lead tracking.
  if (str(body.website, 200)) {
    return NextResponse.json({ ok: true, accepted: false, leadId, test });
  }

  const need = str(body.need, 20) as Need;
  if (!NEEDS.includes(need)) return fail('Please pick what you need help with.');
  const propIn = str(body.property, 20) as Property;
  const property: Property = need === 'commercial' ? 'commercial' : PROPERTIES.includes(propIn) ? propIn : 'residential';
  const residentialNew = need === 'new' && property === 'residential';
  const system = residentialNew ? str(body.system, 40) : '';
  const size = residentialNew || (need === 'maintenance' && property === 'residential') ? str(body.size, 10) : '';
  if (residentialNew && (!SYSTEM_IDS.includes(system) || !SIZE_IDS.includes(size))) {
    return fail('Please answer every question.');
  }
  if (size && !SIZE_IDS.includes(size)) return fail('Please answer every question.');
  const city = str(body.city, 40);
  if (city && !CITY_OPTIONS.includes(city)) return fail('Please choose your city.');
  const variant = QUOTE_VARIANTS[str(body.variant, 30)]?.id ?? DEFAULT_VARIANT.id;

  const name = str(body.name, 100).replace(/[<>]/g, '').replace(/\s+/g, ' ');
  const nameParts = name.split(' ').filter(Boolean);
  const firstName = nameParts[0] ?? '';
  const lastName = nameParts.slice(1).join(' ');
  let phone = str(body.phone, 30).replace(/\D/g, '');
  if (phone.length === 11 && phone.startsWith('1')) phone = phone.slice(1);
  const email = str(body.email, 120);
  const zip = str(body.zip, 10);
  if (nameParts.length < 2) return fail('Please enter your first and last name.');
  if (phone.length !== 10) return fail('Please enter a 10-digit phone number.');
  // Email is optional; if given it must look like one.
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail('Please check your email, or leave it blank.');
  if (!/^\d{5}$/.test(zip)) return fail('Please enter a 5-digit ZIP code.');
  if (body.consent !== true) return fail('Please accept the terms to continue.');
  const consentText = str(body.consentText, 1000);

  const attrIn = (body.attribution && typeof body.attribution === 'object' ? body.attribution : {}) as Record<string, unknown>;
  const attribution: Record<string, string> = {};
  for (const k of ATTRIBUTION_KEYS) {
    const v = str(attrIn[k], k === 'landing_url' ? 1000 : 500);
    if (v) attribution[k] = v;
  }

  const tier = priceTier(need, size, property);
  const phoneFmt = `(${phone.slice(0, 3)}) ${phone.slice(3, 6)}-${phone.slice(6)}`;
  const submittedAt = new Date().toISOString();

  const needLabel =
    property === 'commercial' && need !== 'commercial' ? labelFor(BIZ_NEED_CHOICES, need) : labelFor(NEED_CHOICES, need);
  const rows: [string, string][] = [
    ['Name', name],
    ['First name', firstName],
    ['Last name', lastName],
    ['Phone', phoneFmt],
    ['Email', email || '(not given)'],
    ['ZIP', zip],
    ['Needs', needLabel],
    ['Property', property === 'commercial' ? 'Commercial' : 'Residential'],
  ];
  if (residentialNew) rows.push(['Heats and cools with', labelFor(SYSTEM_CHOICES, system)]);
  if (size) rows.push(['Home size', labelFor(SIZE_CHOICES, size)]);
  if (city) rows.push(['City', city]);
  if (need === 'maintenance' && property === 'residential') {
    rows.push(['Shown on results page', 'Maintenance plan offer ($179.90 per unit)']);
  }
  rows.push(['Landing page (lp_variant)', variant]);
  if (residentialNew) {
    rows.push([
      'Shown on results page',
      tier
        ? `${tier.tons}-ton system, about $${tier.monthly}/month on approved credit`
        : 'No price shown (custom quote, call to size)',
    ]);
  }
  rows.push(['Consent', `${consentText || '(text missing)'} [accepted ${submittedAt}]`]);
  for (const [k, v] of Object.entries(attribution)) rows.push([k, v]);
  rows.push(['Lead ID', leadId]);
  rows.push(['Submitted', submittedAt]);

  const subject = `${test ? '[TEST] ' : ''}New Quote Funnel Lead — ${name}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto;">
      <div style="background-color: #021735; padding: 18px 20px; color: #fff;">
        <h1 style="margin: 0; font-size: 22px;">New Quote Funnel Lead</h1>
        <p style="margin: 6px 0 0; font-size: 14px;">${test ? 'TEST SUBMISSION — not sent to Viking. ' : ''}From lp.viking-hvac.com/quote</p>
      </div>
      <div style="padding: 20px; background-color: #f7f8fa;">
        <p style="margin: 0 0 14px; font-size: 16px;"><a href="tel:+1${phone}" style="color: #004281; font-weight: bold;">Call ${esc(name)}: ${phoneFmt}</a></p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          ${rows
            .map(
              ([k, v]) => `<tr>
            <td style="padding: 7px 10px; font-weight: bold; color: #374151; border-bottom: 1px solid #e5e7eb; width: 34%; vertical-align: top;">${esc(k)}</td>
            <td style="padding: 7px 10px; color: #111827; border-bottom: 1px solid #e5e7eb; word-break: break-word;">${esc(v)}</td>
          </tr>`
            )
            .join('')}
        </table>
      </div>
    </div>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');

  const to = test ? TEST_TO : VIKING_TO;

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    if (test) {
      // Local runs without SMTP: log instead of sending.
      console.log(`[quote-lead] TEST lead (no SMTP configured), would send to ${to.join(', ')}\n${subject}\n${text}`);
      return NextResponse.json({ ok: true, accepted: true, leadId, test, emailed: false });
    }
    console.error('[quote-lead] SMTP_USER or SMTP_PASS is not set');
    return fail('We could not send your request. Please call us.', 500);
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
    await transporter.sendMail({
      from: `Viking HVAC Quote Funnel <${process.env.SMTP_USER}>`,
      to: to.join(', '),
      ...(email ? { replyTo: email } : {}),
      subject,
      html,
      text,
    });
  } catch (err) {
    console.error('[quote-lead] send failed', err);
    return fail('We could not send your request. Please call us.', 500);
  }

  return NextResponse.json({ ok: true, accepted: true, leadId, test, emailed: true });
}
