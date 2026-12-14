import type { NextConfig } from "next";

/**
 * Security headers applied to all routes.
 * Mirrors the proven QC Mechanical blog config, adapted to Viking's image
 * hosts. https://nextjs.org/docs/app/api-reference/config/next-config-js/headers
 */
const securityHeaders = [
  // Prevent clickjacking — blog should never be iframed
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  // Prevent MIME type sniffing
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  // Enable HSTS — force HTTPS for 2 years, include subdomains
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  // Control referrer info sent with requests
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  // Disable browser features we don't use
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  // XSS protection (legacy browsers)
  {
    key: "X-XSS-Protection",
    value: "1; mode=block",
  },
  // Content Security Policy — strict but allows what the blog needs
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // Scripts: self + Next.js inline/eval + Meta Pixel loader
      // + Google reCAPTCHA v2 (www.google.com, www.gstatic.com) used by the LP
      // and careers forms, + GTM / Google Ads / GA4 (lp. loads GTM, blog. and
      // careers. load GA4 directly). Without these the browser blocks the
      // CAPTCHA script, so LP forms cannot be submitted (verified 2026-12-05).
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://connect.facebook.net https://www.google.com https://www.gstatic.com https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://ad.doubleclick.net",
      // Frames: reCAPTCHA widget/challenge, GTM noscript, Google Ads tags
      "frame-src 'self' https://www.google.com https://www.googletagmanager.com https://td.doubleclick.net",
      // Styles: self + inline (Tailwind)
      "style-src 'self' 'unsafe-inline'",
      // Images: self + the CDNs/hosts the Viking blog references.
      // lh3/*.googleusercontent.com: Google Drive-hosted post images
      // (~49 per page) — MUST be allowed or hero/inline images break.
      "img-src 'self' data: https://images.pexels.com https://static.wixstatic.com https://www.viking-hvac.com https://blog.viking-hvac.com https://lp.viking-hvac.com https://lh3.googleusercontent.com https://*.googleusercontent.com https://drive.google.com https://www.facebook.com https://www.google.com https://www.gstatic.com https://www.googletagmanager.com https://*.google-analytics.com https://googleads.g.doubleclick.net https://stats.g.doubleclick.net https://ad.doubleclick.net",
      // Fonts: self + Google Fonts (defense in depth if next/font emits them)
      "font-src 'self' https://fonts.gstatic.com https://fonts.googleapis.com",
      // Connect: self + Meta Pixel event beacons
      "connect-src 'self' https://www.facebook.com https://connect.facebook.net https://www.google.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://stats.g.doubleclick.net https://*.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://ad.doubleclick.net",
      // Object embeds: none
      "object-src 'none'",
      // Frame ancestors: none (same as X-Frame-Options DENY)
      "frame-ancestors 'none'",
      // Base URI: self only
      "base-uri 'self'",
      // Form actions: self only (defense in depth)
      "form-action 'self'",
      // Upgrade insecure requests
      "upgrade-insecure-requests",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    domains: ["blog.viking-hvac.com", "static.wixstatic.com"],
  },

  // Apply security headers to all routes
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },

  // Disable x-powered-by header (leaks framework info)
  poweredByHeader: false,
};

export default nextConfig;
