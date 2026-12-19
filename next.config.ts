import type { NextConfig } from "next";

/** Sent with every page: no framing by other sites, no guessing file types, careful referrers. */
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  // Browsers use HTTPS only for this site for a year (they ignore it over plain http, as on localhost).
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      // The admin and sign-in pages are never stored by shared caches.
      { source: "/admin/:path*", headers: [{ key: "Cache-Control", value: "private, no-store" }] },
    ];
  },
  async redirects() {
    return [
      // Old links that end in .html, and common old addresses, go to the new pages.
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/:page(about|services|visa-services|destinations|packages|experiences|corporate|how-it-works|contact|privacy).html", destination: "/:page", permanent: true },
      { source: "/visa", destination: "/visa-services", permanent: true },
      // Visa processing has its own page, Visa services.
      { source: "/services/visa-processing", destination: "/visa-services", permanent: true },
      { source: "/blog", destination: "/journal", permanent: true },
      { source: "/testimonials", destination: "/stories", permanent: true },
    ];
  },
  images: {
    // Photos uploaded in the admin are served by Cloudinary (phase 8).
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
