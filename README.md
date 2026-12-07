# Adwordix — Premium 3D SEO Agency Website

Production-ready Next.js website for **Adwordix**, India's AI-Powered Digital Growth Agency.
40 pages plus API routes, interactive WebGL scenes, GSAP/Lenis animation, working lead forms and full technical SEO.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL and a form delivery option
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
npm run typecheck
```

Requires **Node.js 20.9+** (tested on Node 22).

## Stack (all free / open source)

| Area | Tech |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| Styling | Tailwind CSS 4 (design tokens in `src/styles/globals.css`) |
| 3D | Three.js, React Three Fiber, Drei, custom GLSL shaders |
| Animation | GSAP + ScrollTrigger, Framer Motion, Lenis |
| Forms | React Hook Form + Zod (shared client/server schemas), Nodemailer |
| Icons | Lucide React (brand glyphs are inline SVG) |
| Fonts | Space Grotesk + Inter, self-hosted via `next/font/local` (OFL) |

---

## ⚠️ Before going live — checklist

All of these are centralised so you never edit page components:

1. **`src/config/site.ts`** — every value marked `VERIFY`: legal name, phone, address, emails, social URLs, founding year.
2. **Statistics** (`siteConfig.stats`) came from the brief as *"to be verified"*. Confirm each figure, then set `statsVerified: true` (a dev-only reminder shows until you do).
3. **Testimonials** (`src/content/people.ts`) are clearly labelled placeholders. Replace them with real, authorised quotes, or remove the `<Testimonials />` section from `src/app/page.tsx`. Never publish invented reviews.
4. **Case studies** (`src/content/case-studies.ts`) are samples (`isSample: true`). While a case study is a sample it shows a "Sample" badge, is `noindex` and is left out of the sitemap. Replace it with verified results and set `isSample: false`.
5. **Team** (`src/content/people.ts`) uses placeholders. `Person` schema is only emitted for members with `isPlaceholder: false`.
6. **Careers roles** (`src/content/company.ts → careers.roles`) are examples. Edit them, or empty the array to show the "no open roles" state.
7. **Legal pages** (`src/content/legal.ts`) are a sensible template matched to how this site handles data. Have them reviewed by a lawyer for India DPDP / GDPR / CCPA as applicable.
8. **Form delivery** (below). Without it, production forms show a clear "temporarily unavailable, please email us" message. They never pretend to have sent anything.

---

## Forms & lead delivery

Four forms post to one API route, `POST /api/leads/[form]` (`audit`, `contact`, `partner`, `newsletter`):

- **Client validation**: React Hook Form + Zod, with accessible labels, inline errors and success/error states.
- **Server validation**: the same Zod schemas run in `src/app/api/leads/[form]/route.ts`.
- **Spam protection**: a hidden honeypot field, a minimum fill time, a per-IP rate limit, a same-origin check and a payload size cap. Bot submissions are silently dropped.
- **Delivery adapters** live in `src/lib/leads.ts`. Configure one or both in `.env.local`:

| Option | Env vars | Notes |
|---|---|---|
| SMTP email (Nodemailer) | `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `LEADS_TO_EMAIL`, `LEADS_FROM_EMAIL` | Works with any SMTP provider (Google Workspace, Zoho, SES, Mailgun…) |
| Webhook | `LEADS_WEBHOOK_URL`, optional `LEADS_WEBHOOK_SECRET` | POSTs JSON to a CRM, Zapier/Make/n8n, Slack, Apps Script… |
| Dev file | (automatic) | In `npm run dev` only, with nothing configured, leads go to `.data/leads.jsonl` |

To add another provider, write a function that returns `{ name, send(lead) }` and add it to `adapters()`.

> The rate limiter is in-memory, one per server instance. On multi-instance or serverless hosting, swap it for a shared store such as Redis or Upstash using the same function shape.

---

## Editing content

| What | File |
|---|---|
| Brand, contact, nav, footer, social, stats | `src/config/site.ts` |
| 301 redirects | `src/config/redirects.ts` |
| Services (12; drive cards, nav, footer, sitemap and `/[slug]/` pages) | `src/content/services.ts` |
| Industries (10 cards; 8 with `/industries/[slug]/` pages) | `src/content/industries.ts` |
| Case studies | `src/content/case-studies.ts` |
| Blog posts (HTML body; pagination is automatic past 6 posts) | `src/content/blog.ts` |
| FAQs | `src/content/faqs.ts` |
| Team & testimonials | `src/content/people.ts` |
| Homepage blocks, process, why-us, careers, resources | `src/content/company.ts` |
| Legal copy | `src/content/legal.ts` |
| Colours, fonts, spacing tokens | `src/styles/globals.css` (`@theme`) |

Each service and industry page has its own unique headline, intro, outcomes, capabilities, deliverables, process, FAQs and related links. Pages share no duplicated copy.

To connect a headless CMS later, replace the exports in `src/content/*` with fetches that return the same TypeScript types (`src/types/content.ts`).

---

## Pages

`/` · `/about-us/` · `/our-team/` · `/contact-us/` · `/careers/` · `/services/` ·
11 service pages (`/seo-services/`, `/ai-seo/`, `/geo-services/`, `/aeo-services/`, `/technical-seo/`, `/local-seo/`, `/link-building/`, `/content-marketing/`, `/google-ads/`, `/social-media-marketing/`, `/website-development/`) ·
`/white-label-seo/` (dedicated page with the partner form) ·
`/industries/` + 8 industry pages · `/case-studies/` + `[slug]` · `/blog/` + `[slug]` + `/blog/page/[n]/` ·
`/resources/` · `/faqs/` · `/privacy-policy/` · `/terms-and-conditions/` · `/cookie-policy/` · custom 404.

---

## 3D & animation architecture

- **Hero** (`src/components/3d/HeroScene.tsx`): a noise-displaced iridescent metal orb (GLSL injected into `MeshPhysicalMaterial`), a Fresnel glow shell, an AI node network with pulsing shader points, orbit rings with satellites, an animated 3D growth chart and shader-driven data particles. It also has a mouse-following light, a camera rig that follows the pointer, and scroll-based camera movement. An HTML layer adds parallax with a typing search UI, ranking cards and keyword chips.
- **Final CTA** (`PortalScene.tsx`): a GLSL vortex portal with a particle tunnel.
- **`Lazy3D`** loads scenes with dynamic import, only when they are near the viewport and the device qualifies (desktop width, WebGL, at least 4 cores, no Save-Data, no reduced motion). It pauses rendering offscreen. Everywhere else it falls back to `CssOrb`, a zero-JS CSS/SVG orb.
- Other interactive sections use CSS 3D for performance: the floating glass search-pillars, tilt cards, the white-label workflow and the orbiting "Why choose" features.
- **GSAP ScrollTrigger** drives the pinned horizontal process timeline, split-text headings and staggered reveals. Lenis provides smooth scrolling and is synced to ScrollTrigger.
- `prefers-reduced-motion` is respected throughout: no Lenis, no WebGL, and static content.
- Content is never hidden from crawlers. Reveal pre-hiding only applies when `html.js` is set.

## Technical SEO implemented

Unique title, description and canonical URL on every page (crawl-verified, with zero duplicates) · one H1 per page · semantic HTML5 ·
dynamic `sitemap.xml` (samples excluded) · `robots.txt` (blocks `/api/`) · Open Graph and Twitter cards with generated OG images (site-wide plus one per post) ·
JSON-LD: `Organization` + `ProfessionalService`, `WebSite`, `Service`, `BreadcrumbList`, `BlogPosting`, `FAQPage`, and `Person` once team data is real. No ratings or reviews are marked up ·
visible breadcrumbs · trailing-slash URLs · 301 redirects from config · pagination with `rel=prev/next` · `noindex` controls · custom 404 · security headers · web manifest.

## Measured results (this build)

Lighthouse on `next start`, run in a CPU-throttled sandbox:

| Page | Perf | A11y | Best Practices | SEO |
|---|---|---|---|---|
| Home, desktop | 99 | 100* | 100 | 100 |
| Contact, desktop | 99 | 100* | 100 | 100 |
| Home, mobile (simulated slow 4G + 4× CPU) | 65 | 100 | 100 | 100 |
| Service page, mobile | 80 | 100 | 100 | 100 |
| Blog post, mobile | 90 | 100 | 100 | 100 |

\*Desktop scored 96 before a final tap-target fix to the nav dropdown buttons. That fix is included.

CLS is 0 on every audited page. On the mobile homepage, the remaining cost is hydrating a long, highly interactive page (React plus animation libraries) under 4× CPU throttling. Re-measure on your production host (for example Vercel), where real devices typically score higher than this sandbox. If needed, the next steps are:
1. Lazy-hydrate below-the-fold client sections.
2. Drop Framer Motion from the route `template.tsx`.
3. Trim the homepage section count.

## Deployment

Works on Vercel, Netlify or any Node host (`npm run build && npm start`). Set `NEXT_PUBLIC_SITE_URL` to the production domain so canonical URLs, the sitemap, Open Graph and schema all use it.
