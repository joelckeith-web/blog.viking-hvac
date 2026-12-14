import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const LP_PRIMARY_SLUG = '/ac-repair';

export function middleware(request: NextRequest) {
  const hostname = request.headers.get('host') || '';
  const { pathname } = request.nextUrl;

  // ── careers.viking-hvac.com ─────────────────────────────────
  if (hostname.startsWith('careers.')) {
    if (pathname === '/') {
      return NextResponse.rewrite(new URL('/careers', request.url));
    }
    if (pathname === '/thank-you') {
      return NextResponse.rewrite(new URL('/careers/thank-you', request.url));
    }
    if (pathname === '/senior-hvac-service-technician') {
      return NextResponse.rewrite(new URL('/careers/senior-hvac-service-technician', request.url));
    }
    // Internal links use the /careers/ path so they also work on preview URLs;
    // on the careers host, send them to the clean URL.
    if (pathname === '/careers/senior-hvac-service-technician') {
      return NextResponse.redirect(new URL('/senior-hvac-service-technician', request.url), 308);
    }
    if (pathname.startsWith('/api/')) {
      return NextResponse.next();
    }
    if (pathname.startsWith('/blog') || pathname.startsWith('/lp') || pathname === '/sitemap.xml') {
      return NextResponse.rewrite(new URL('/careers', request.url));
    }
    return NextResponse.next();
  }

  // ── lp.viking-hvac.com ──────────────────────────────────────
  if (hostname.startsWith('lp.')) {
    if (pathname.startsWith('/api/')) {
      return NextResponse.next();
    }
    // Static asset / Next internals already excluded by matcher.
    if (pathname.startsWith('/blog') || pathname.startsWith('/careers')) {
      return NextResponse.redirect(new URL(LP_PRIMARY_SLUG, request.url));
    }
    if (pathname === '/') {
      return NextResponse.rewrite(new URL(`/lp${LP_PRIMARY_SLUG}`, request.url));
    }
    // Already prefixed (rare — direct hit) → pass through.
    if (pathname.startsWith('/lp/') || pathname === '/lp') {
      return NextResponse.next();
    }
    // Strip-prefix rewrite: lp.viking-hvac.com/ac-repair → /lp/ac-repair internally.
    // Clone nextUrl so the query string survives (new URL(path, base) drops it,
    // and the quote results page reads its answers from the query).
    const target = request.nextUrl.clone();
    target.pathname = `/lp${pathname}`;
    return NextResponse.rewrite(target);
  }

  // ── Default (blog.viking-hvac.com / www / apex) ────────────
  // Block /lp/* on non-lp subdomains so internal routes don't leak to SEO.
  // Preview deployments are left open so LPs can be reviewed before merge.
  if (
    (process.env.VERCEL_ENV || process.env.NEXT_PUBLIC_VERCEL_ENV) !== 'preview' &&
    (pathname.startsWith('/lp/') || pathname === '/lp')
  ) {
    return NextResponse.rewrite(new URL('/', request.url));
  }

  // Preview: render LPs with the same chrome they get on lp.
  if (pathname.startsWith('/lp/') || pathname === '/lp') {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-viking-lp', '1');
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|images/).*)'],
};
