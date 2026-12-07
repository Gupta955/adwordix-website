import type { BlogPost } from "@/types/content";

/**
 * BLOG POSTS — body is trusted HTML authored in this repository.
 * To connect a headless CMS later, replace these exports with a fetch while
 * keeping the same BlogPost shape.
 */
export const BLOG_PAGE_SIZE = 6;

export const posts: BlogPost[] = [
  {
    slug: "what-is-generative-engine-optimization",
    title: "What Is Generative Engine Optimization (GEO)? A Practical Guide",
    description: "GEO explained: how generative engines choose sources, how GEO differs from SEO and AEO, and a practical framework to grow your brand's share of AI answers.",
    date: "2026-11-18",
    author: "Adwordix Editorial Team",
    category: "GEO",
    readMinutes: 8,
    body: `
<p>When a buyer asks an AI assistant to recommend a tool, compare two services or explain a problem, the response is no longer a list of links. It is a composed answer, often citing a handful of sources and naming a few brands. <strong>Generative Engine Optimization (GEO)</strong> is the practice of increasing how often your brand is mentioned, recommended and cited in those answers.</p>
<h2>How generative engines choose what to say</h2>
<p>Generative engines combine two kinds of knowledge. The first is what the underlying model learned during training — a broad, slowly updated picture of the web. The second is what the engine retrieves at the moment of the question, from a live search index. The answer is a synthesis of both.</p>
<p>That means GEO has two horizons:</p>
<ul>
<li><strong>Retrieval visibility:</strong> being one of the pages the engine fetches and finds useful right now. This responds to change within weeks.</li>
<li><strong>Model familiarity:</strong> being consistently described across many trusted sources so that the model "knows" your brand. This changes more slowly and depends heavily on off-site corroboration.</li>
</ul>
<h2>GEO vs SEO vs AEO</h2>
<p>Traditional SEO earns positions in ranked results. AEO (Answer Engine Optimization) targets direct-answer surfaces such as featured snippets and voice responses. GEO targets long-form, multi-source answers written by AI. The foundations overlap — crawlable, helpful, authoritative content — but GEO places extra weight on entity clarity, quotable structure and third-party evidence.</p>
<h2>A practical GEO framework</h2>
<h3>1. Build a prompt library</h3>
<p>List the real questions your buyers ask at each stage: problem discovery, solution comparison, vendor shortlisting and implementation. Group them by intent. A useful library usually contains between 100 and 300 prompts.</p>
<h3>2. Benchmark your share of voice</h3>
<p>Run those prompts across the engines your audience uses. For each, record whether your brand is mentioned, whether it is recommended and whether your site is cited. Do the same for your main competitors. Repeat on a fixed schedule — outputs vary, so trends matter more than single answers.</p>
<h3>3. Map the sources engines trust</h3>
<p>Look at which domains are cited most often in your category. They are frequently review platforms, industry publications, comparison articles and well-structured documentation. These become your digital PR and partnership targets.</p>
<h3>4. Engineer quotable content</h3>
<ul>
<li>Lead sections with a clear, direct answer before expanding.</li>
<li>Include original data, specific figures and named expert perspectives.</li>
<li>Use comparison tables, definitions and step-by-step structures.</li>
<li>Keep brand facts — pricing model, features, locations — identical everywhere.</li>
</ul>
<h3>5. Earn corroboration</h3>
<p>A claim on your own site is a claim. The same claim repeated by independent, credible sources becomes evidence. Reviews, expert commentary, inclusion in reputable lists and accurate directory profiles all strengthen how engines describe you.</p>
<h2>What not to do</h2>
<p>Avoid tactics that try to manipulate models with hidden text, mass-produced pages or fabricated reviews. They are unreliable, increasingly detected and damaging to the trust that GEO depends on.</p>
<h2>Where to start</h2>
<p>Begin with ten high-value prompts, benchmark them and fix the most obvious gaps: inaccurate brand facts, missing comparison content and weak presence on the sources engines already cite. If you want a structured starting point, our <a href="/geo-services/">GEO services</a> team can run the benchmark with you, or you can request a <a href="/contact-us/#audit">free SEO and AI visibility audit</a>.</p>
`,
  },
  {
    slug: "technical-seo-checklist",
    title: "The Technical SEO Checklist for Modern Websites",
    description: "A prioritised technical SEO checklist covering crawling, indexing, rendering, Core Web Vitals, structured data and international setups for modern websites.",
    date: "2026-10-27",
    author: "Adwordix Editorial Team",
    category: "Technical SEO",
    readMinutes: 10,
    body: `
<p>Technical SEO decides whether search engines can discover, render, understand and trust your pages. This checklist is ordered by impact — work from the top down.</p>
<h2>1. Crawlability</h2>
<ul>
<li>Check <code>robots.txt</code> isn't blocking important sections, CSS or JavaScript.</li>
<li>Make sure every important page is reachable through internal links within a few clicks of the homepage.</li>
<li>Find and fix broken internal links and redirect chains.</li>
<li>Submit a clean XML sitemap that only lists canonical, indexable URLs returning 200.</li>
</ul>
<h2>2. Indexation control</h2>
<ul>
<li>Use self-referencing canonical tags on every indexable page.</li>
<li>Apply <code>noindex</code> to thin utility pages: internal search results, filtered duplicates, thank-you pages.</li>
<li>Compare indexed pages in Search Console against the pages you intend to rank. Large gaps in either direction signal a problem.</li>
</ul>
<h2>3. Rendering</h2>
<p>If your site relies on JavaScript, test what search engines actually see. Server-side rendering or static generation — as frameworks like Next.js provide — makes critical content and links available in the initial HTML. Avoid content that only appears after user interaction.</p>
<h2>4. Core Web Vitals</h2>
<ul>
<li><strong>LCP:</strong> serve the hero image or headline quickly; preload key assets, compress images to AVIF or WebP and avoid render-blocking scripts.</li>
<li><strong>INP:</strong> break up long JavaScript tasks, defer non-essential scripts and keep event handlers light.</li>
<li><strong>CLS:</strong> reserve space for images, embeds and ads; avoid injecting content above existing content.</li>
</ul>
<p>Always validate against field data from real users, not just lab tests.</p>
<h2>5. Site architecture</h2>
<p>Group content into clear hubs and clusters. Use descriptive, stable URLs. Link from strong pages to priority pages with descriptive anchor text. Breadcrumbs help both users and crawlers understand hierarchy.</p>
<h2>6. Structured data</h2>
<p>Add schema that reflects visible content: Organization, BreadcrumbList, Article, Product, Service and LocalBusiness where relevant. Validate it, and never mark up reviews or ratings that don't exist on the page.</p>
<h2>7. International SEO</h2>
<ul>
<li>Use <code>hreflang</code> with return links for each language or region version.</li>
<li>Keep one URL per language-region combination.</li>
<li>Don't auto-redirect users purely on IP address.</li>
</ul>
<h2>8. Migrations</h2>
<p>Before any redesign or replatform, map every old URL to its new destination, test redirects on staging, preserve metadata and content parity, and monitor closely for several weeks after launch.</p>
<h2>Make it routine</h2>
<p>Technical SEO isn't a one-off project. Schedule monthly crawls and review Search Console reports after every deployment. If you'd like an expert review, explore our <a href="/technical-seo/">technical SEO services</a>.</p>
`,
  },
  {
    slug: "white-label-seo-guide-for-agencies",
    title: "White Label SEO for Agencies: How to Scale Without Hiring",
    description: "How white-label SEO works, when it makes sense for agencies, how to evaluate a fulfilment partner and how to protect client relationships and margins.",
    date: "2026-09-30",
    author: "Adwordix Editorial Team",
    category: "White Label",
    readMinutes: 7,
    body: `
<p>Many agencies reach a point where SEO demand outpaces delivery capacity. Hiring senior specialists is slow and expensive, and freelancers can be inconsistent. <strong>White-label SEO</strong> lets you keep selling while a specialist partner delivers the work under your brand.</p>
<h2>How white-label SEO works</h2>
<ol>
<li>You sell SEO to your client at your own pricing.</li>
<li>Your fulfilment partner performs the audits, strategy, implementation, content and links.</li>
<li>Reports and deliverables arrive in your branding.</li>
<li>Your client continues to work only with you.</li>
</ol>
<h2>When it makes sense</h2>
<ul>
<li>You're turning away SEO work or delivering it late.</li>
<li>You want to add SEO to a web design, PPC or social offering.</li>
<li>You need specialist capability — technical audits, migrations, AI search — occasionally rather than full-time.</li>
</ul>
<h2>How to evaluate a partner</h2>
<h3>Confidentiality</h3>
<p>Insist on a mutual NDA and a clear policy of no direct client contact. Check that no partner branding appears in documents, file metadata or reports.</p>
<h3>Transparency</h3>
<p>You should see exactly what was done each month — tickets, content, live link URLs — so you can explain the work confidently to clients.</p>
<h3>Quality standards</h3>
<p>Ask how they build links, who writes content and how they QA technical recommendations. Shortcuts become your reputational risk.</p>
<h3>Communication</h3>
<p>A dedicated account manager who understands your agency and clients is more valuable than a ticket queue.</p>
<h2>Protecting your margins</h2>
<p>Agree wholesale pricing that leaves room for your account management and profit. Package services into clear tiers so sales conversations stay simple.</p>
<h2>Getting started</h2>
<p>Start with one or two clients, agree workflows and reporting, then scale. Learn more about our <a href="/white-label-seo/">white-label SEO partnership</a> or <a href="/white-label-seo/#partner">apply to become a partner</a>.</p>
`,
  },
];

export const sortedPosts = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
