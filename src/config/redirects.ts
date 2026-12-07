/**
 * 301 REDIRECTS
 * Add legacy URLs here when pages move. Applied in next.config.ts as permanent (308/301) redirects.
 * `from` supports Next.js path matching, e.g. "/old-blog/:slug".
 */
export const redirects: { from: string; to: string }[] = [
  { from: "/about", to: "/about-us/" },
  { from: "/contact", to: "/contact-us/" },
  { from: "/team", to: "/our-team/" },
  { from: "/white-label", to: "/white-label-seo/" },
  { from: "/privacy", to: "/privacy-policy/" },
  { from: "/terms", to: "/terms-and-conditions/" },
];
