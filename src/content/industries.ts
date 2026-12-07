import type { Industry } from "@/types/content";

/** INDUSTRIES — homepage cards use all; entries with hasPage get /industries/<slug>/. */
export const industries: Industry[] = [
  {
    slug: "ecommerce-seo", name: "Ecommerce", icon: "shopping", hasPage: true,
    summary: "Category, product and feed optimisation that turns search demand into sales.",
    challenges: ["Thousands of thin or duplicate product pages", "Faceted navigation creating index bloat", "Marketplaces outranking your own store"],
    solutions: ["Category-first architecture and internal linking", "Facet and parameter control with canonical strategy", "Product schema, feeds and review markup"],
    seo: { title: "Ecommerce SEO Services for Online Stores", description: "Ecommerce SEO that grows revenue: category architecture, product page optimisation, faceted navigation control, product schema and Shopping feed alignment." },
    hero: { headline: "Turn category searches into checkout sessions.", sub: "Ecommerce SEO for Shopify, WooCommerce, Magento and custom stores — built around the categories and products that drive margin." },
    intro: [
      "Online stores face SEO problems that content sites never see: thousands of near-identical products, filters that spawn millions of URLs, seasonal stock and fierce competition from marketplaces.",
      "We prioritise the category and subcategory pages that capture high-intent demand, fix the technical issues that waste crawl budget, and enrich product pages so they win in organic results, Shopping and AI shopping answers.",
    ],
    playbook: [
      { title: "Category architecture", text: "Build category hubs around how customers search, not how your warehouse is organised." },
      { title: "Facet governance", text: "Decide which filter combinations deserve indexable pages and block the rest." },
      { title: "Product page enrichment", text: "Unique descriptions, FAQs, specs and structured data at scale." },
      { title: "Merchant & feed alignment", text: "Keep Merchant Center feeds, prices and availability consistent with your site." },
    ],
    keyServices: ["technical-seo", "seo-services", "google-ads", "content-marketing"],
    faqs: [
      { q: "Which ecommerce platforms do you work with?", a: "Shopify, WooCommerce, Magento (Adobe Commerce), BigCommerce and custom or headless storefronts." },
      { q: "How do you handle out-of-stock products?", a: "It depends on whether the product returns. We use clear rules — keep and signpost, redirect to a close alternative, or retire — to protect rankings and UX." },
    ],
  },
  {
    slug: "fashion-seo", name: "Fashion & Apparel", icon: "shirt", hasPage: true,
    summary: "Trend-aware SEO for seasonal collections, lookbooks and style-led discovery.",
    challenges: ["Short product lifecycles and seasonal URLs", "Image-heavy pages with slow load times", "Competing with marketplaces and big-box retailers"],
    solutions: ["Evergreen category URLs that persist across seasons", "Image optimisation and visual search readiness", "Trend content and style guides that earn links"],
    seo: { title: "Fashion SEO Services for Apparel & Lifestyle Brands", description: "Fashion SEO for apparel brands: evergreen collection architecture, trend content, image SEO and fast, visual product pages that rank and convert." },
    hero: { headline: "Style that ranks, season after season.", sub: "SEO for fashion and apparel brands that keeps authority intact as collections change." },
    intro: [
      "Fashion moves quickly, but search authority builds slowly. When every season brings new URLs, brands lose the equity they spent months earning.",
      "We design collection architecture that persists, optimise heavy visual pages for speed, and create trend and styling content that captures discovery searches before customers know which product they want.",
    ],
    playbook: [
      { title: "Evergreen collections", text: "Persistent URLs for categories like 'linen shirts' that accumulate authority every season." },
      { title: "Trend capture", text: "Fast-turnaround content for emerging searches and styles." },
      { title: "Visual SEO", text: "Image compression, alt text and structured data for visual search." },
      { title: "Brand demand", text: "Coordinated social and PR to grow branded search." },
    ],
    keyServices: ["seo-services", "content-marketing", "social-media-marketing", "technical-seo"],
    faqs: [
      { q: "What happens to old season product URLs?", a: "We redirect discontinued items to the closest evergreen collection or successor product so their authority isn't lost." },
      { q: "Can SEO help with new collection launches?", a: "Yes. We prepare pages, internal links and content ahead of launch so new collections are indexed and discoverable on day one." },
    ],
  },
  {
    slug: "fintech-seo", name: "Fintech", icon: "landmark", hasPage: true,
    summary: "Compliant, trust-first SEO for regulated financial products and platforms.",
    challenges: ["Strict YMYL quality expectations", "Compliance reviews slowing content", "Highly competitive comparison keywords"],
    solutions: ["Expert-reviewed content with clear authorship", "Compliance-ready content workflows", "Entity and trust signals across the web"],
    seo: { title: "Fintech SEO Services for Financial Brands", description: "Fintech SEO built for YMYL standards: expert-reviewed content, compliance-friendly workflows, trust signals and AI search visibility for financial products." },
    hero: { headline: "Earn trust in the most scrutinised category in search.", sub: "SEO for payments, lending, wealth, insurance and banking platforms — built for YMYL standards and compliance teams." },
    intro: [
      "Financial content falls under 'Your Money or Your Life' quality standards. Search engines and AI systems look for clear expertise, transparent authorship and corroborated trust before they surface financial advice.",
      "We build content operations that satisfy both search quality expectations and your compliance team, and we strengthen the entity and reputation signals that determine whether your brand is cited for high-value financial queries.",
    ],
    playbook: [
      { title: "Expert authorship", text: "Named, credentialed reviewers and transparent editorial policies." },
      { title: "Compliance workflow", text: "Briefs and review stages designed around legal approval." },
      { title: "Comparison content", text: "Honest, well-sourced comparisons and calculators." },
      { title: "AI search trust", text: "Entity clarity and authoritative mentions for AI answers." },
    ],
    keyServices: ["ai-seo", "content-marketing", "technical-seo", "link-building"],
    faqs: [
      { q: "Can you work with our compliance team?", a: "Yes. We build approval stages into the content workflow and keep an audit trail of changes." },
      { q: "Do you write financial advice?", a: "We produce educational content reviewed by qualified experts. Regulated advice remains your responsibility and is clearly separated." },
    ],
  },
  {
    slug: "travel-seo", name: "Travel & Hospitality", icon: "plane", hasPage: true,
    summary: "Destination, booking and experience SEO to compete with OTAs and win direct bookings.",
    challenges: ["OTAs dominating booking searches", "Highly seasonal demand", "Duplicate content across destinations"],
    solutions: ["Destination hubs with genuine local expertise", "Seasonal content calendars planned months ahead", "Hotel, offer and event schema"],
    seo: { title: "Travel SEO Services for Hotels, Tours & Travel Brands", description: "Travel and hospitality SEO that wins direct bookings: destination content, seasonal planning, local SEO for properties and structured data for offers." },
    hero: { headline: "More direct bookings, less dependence on OTAs.", sub: "SEO for hotels, tour operators, travel agencies and travel tech brands." },
    intro: [
      "Online travel agencies and aggregators spend heavily on search. Independent brands win by being more useful and more specific — with real destination knowledge, unique experiences and fast booking journeys.",
      "We build destination and experience content that captures early-stage inspiration, optimise property listings locally and make booking pages fast, so more travellers choose you directly.",
    ],
    playbook: [
      { title: "Inspiration content", text: "Itineraries and guides that capture planning-stage searches." },
      { title: "Seasonal planning", text: "Publishing ahead of peak demand windows." },
      { title: "Property local SEO", text: "Google Business Profile and map visibility for each property." },
      { title: "Booking UX", text: "Fast, mobile-friendly booking paths that reduce drop-off." },
    ],
    keyServices: ["local-seo", "content-marketing", "seo-services", "google-ads"],
    faqs: [
      { q: "Can we really compete with OTAs?", a: "On broad booking terms it's tough. On destination, experience and long-tail searches, specialist brands regularly outrank OTAs with better content." },
      { q: "Do you support multiple languages?", a: "Yes, we set up international SEO with correct hreflang and localised content for key source markets." },
    ],
  },
  {
    slug: "real-estate-seo", name: "Real Estate", icon: "building", hasPage: true,
    summary: "Local and listing SEO for developers, brokers and property portals.",
    challenges: ["Listings that expire and create dead URLs", "Hyper-local competition", "Portals outranking agency sites"],
    solutions: ["Area and neighbourhood guides that persist", "Local SEO for every office", "Listing schema and expiry handling"],
    seo: { title: "Real Estate SEO Services for Agents & Developers", description: "Real estate SEO for brokers, developers and portals: neighbourhood content, local SEO, listing optimisation and expiry handling that generate qualified enquiries." },
    hero: { headline: "Be found where buyers start their property search.", sub: "SEO for real estate developers, brokerages and property platforms in competitive local markets." },
    intro: [
      "Property searches are local, high-value and research-heavy. Buyers compare neighbourhoods, prices and developers for weeks before they enquire.",
      "We build area expertise into your site with neighbourhood and project pages, optimise local profiles for every office, and handle listing lifecycles so expired properties never become dead ends.",
    ],
    playbook: [
      { title: "Neighbourhood hubs", text: "Evergreen guides with amenities, prices and insights." },
      { title: "Project pages", text: "Rich pages for developments with floor plans and FAQs." },
      { title: "Local dominance", text: "Map pack visibility for every branch." },
      { title: "Listing lifecycle", text: "Rules for sold and expired listings that preserve value." },
    ],
    keyServices: ["local-seo", "seo-services", "google-ads", "content-marketing"],
    faqs: [
      { q: "How do you handle sold listings?", a: "We keep valuable listing pages live with 'sold' status and related properties, or redirect to the relevant area page, depending on traffic and links." },
      { q: "Can you help property developers launch projects?", a: "Yes, with pre-launch landing pages, local SEO and paid search to capture early interest." },
    ],
  },
  {
    slug: "healthcare-seo", name: "Healthcare", icon: "heart", hasPage: true,
    summary: "Patient-first, medically reviewed SEO for clinics, hospitals and health brands.",
    challenges: ["YMYL scrutiny on medical content", "Local competition for every specialty", "Privacy and advertising restrictions"],
    solutions: ["Clinician-reviewed content with clear credentials", "Location and specialty page architecture", "Privacy-aware tracking and compliant messaging"],
    seo: { title: "Healthcare SEO Services for Clinics & Hospitals", description: "Healthcare SEO for clinics, hospitals and health brands: clinician-reviewed content, local SEO for every location, and trust signals that meet YMYL standards." },
    hero: { headline: "Help patients find trusted care, faster.", sub: "SEO for hospitals, clinics, dental practices, diagnostics and health brands, built on medically reviewed content." },
    intro: [
      "Health searches carry real consequences, so search engines hold medical content to the highest standards. Clear authorship, clinical review and accurate information are essential.",
      "We combine local SEO for every location and specialty with clinician-reviewed content that answers patient questions honestly, building trust before the first appointment.",
    ],
    playbook: [
      { title: "Clinical review", text: "Content reviewed by qualified practitioners with visible credentials." },
      { title: "Specialty pages", text: "Clear pages for each condition, treatment and specialist." },
      { title: "Location SEO", text: "Optimised profiles and pages for each clinic or branch." },
      { title: "Patient questions", text: "AEO-led answers to symptom, cost and procedure questions." },
    ],
    keyServices: ["local-seo", "aeo-services", "content-marketing", "technical-seo"],
    faqs: [
      { q: "Who reviews medical content?", a: "Your clinicians, or qualified medical reviewers we coordinate with, review content before publishing. Reviewer details are displayed on the page." },
      { q: "Is tracking patient data a concern?", a: "Yes. We configure analytics to avoid collecting sensitive health information and follow applicable privacy requirements in your markets." },
    ],
  },
  {
    slug: "logistics-seo", name: "Logistics", icon: "truck", hasPage: true,
    summary: "Lead-generation SEO for freight, 3PL, warehousing and supply chain companies.",
    challenges: ["Niche, low-volume but high-value keywords", "Long, multi-stakeholder buying cycles", "Location- and lane-specific services"],
    solutions: ["Service, lane and location page architecture", "Thought leadership for procurement teams", "Lead tracking to CRM opportunities"],
    seo: { title: "Logistics SEO Services for Freight, 3PL & Supply Chain", description: "Logistics SEO that generates B2B leads: service and lane pages, location SEO for warehouses, and content for procurement teams, tracked to CRM pipeline." },
    hero: { headline: "Move more freight with every search.", sub: "SEO for freight forwarders, 3PLs, warehousing, courier and supply chain technology companies." },
    intro: [
      "Logistics buyers search with precise needs — a lane, a commodity, a temperature range, a warehouse location. Search volumes are modest, but a single contract can be worth a year of marketing budget.",
      "We map your services, lanes and locations into a page architecture that matches these specific searches, then support long buying cycles with content that answers procurement teams' questions.",
    ],
    playbook: [
      { title: "Lane & service pages", text: "Dedicated pages for routes, modes and specialised services." },
      { title: "Facility local SEO", text: "Map visibility for warehouses and depots." },
      { title: "Procurement content", text: "Guides on compliance, costs and selecting partners." },
      { title: "Pipeline tracking", text: "Organic leads followed through to opportunities and revenue." },
    ],
    keyServices: ["seo-services", "local-seo", "content-marketing", "google-ads"],
    faqs: [
      { q: "Is SEO worth it with low search volumes?", a: "Yes. Logistics contracts are high-value, so even a handful of qualified enquiries a month can deliver strong returns." },
      { q: "Can you target international shippers?", a: "Yes. We build market-specific content and international SEO setups for cross-border services." },
    ],
  },
  {
    slug: "saas-seo", name: "SaaS & Technology", icon: "layers", hasPage: true,
    summary: "Product-led SEO for trials, demos and pipeline across the full SaaS funnel.",
    challenges: ["Competitive 'best' and 'alternatives' keywords", "JavaScript-heavy product sites", "Content that drives traffic but not sign-ups"],
    solutions: ["Comparison, alternatives and integration pages", "Technical SEO for modern frameworks", "Conversion paths from content to trial or demo"],
    seo: { title: "SaaS SEO Services for Trials, Demos & Pipeline", description: "SaaS SEO that grows pipeline: bottom-funnel comparison and integration pages, product-led content, technical SEO for JavaScript sites and AI search visibility." },
    hero: { headline: "SEO that fills the pipeline, not just the blog.", sub: "Product-led SEO for B2B and B2C software companies, from seed stage to scale-up." },
    intro: [
      "SaaS buyers increasingly research with AI assistants and comparison searches before they ever visit a vendor site. Brands that aren't present in those moments are excluded from the shortlist.",
      "We start with bottom-of-funnel pages — alternatives, comparisons, integrations and use cases — then build product-led content that demonstrates your software solving real problems, tracked to trials, demos and revenue.",
    ],
    playbook: [
      { title: "Bottom-funnel first", text: "Comparison, alternative and pricing-intent pages that convert." },
      { title: "Integration & use-case pages", text: "Scalable templates for every integration and workflow." },
      { title: "Product-led content", text: "Tutorials and templates that show your product in action." },
      { title: "AI shortlist visibility", text: "GEO to appear in AI-generated tool recommendations." },
    ],
    keyServices: ["ai-seo", "geo-services", "content-marketing", "technical-seo"],
    faqs: [
      { q: "Do you work with early-stage startups?", a: "Yes. For newer domains we focus on low-competition, high-intent pages and authority building that compounds." },
      { q: "Can you track SEO to revenue?", a: "With access to your CRM or product analytics, we attribute sign-ups, demos and revenue to organic landing pages." },
    ],
  },
  {
    slug: "media-entertainment", name: "Media & Entertainment", icon: "clapperboard", hasPage: false,
    summary: "News, video and publisher SEO for audience growth and discoverability.",
    challenges: ["Fast news cycles and Top Stories competition", "Video and multimedia indexing", "Ad-heavy pages hurting Core Web Vitals"],
    solutions: ["News SEO and article schema workflows", "Video schema and YouTube optimisation", "Ad layout and performance tuning"],
  },
  {
    slug: "b2b", name: "B2B Businesses", icon: "briefcase", hasPage: false,
    summary: "Account-focused SEO that reaches buying committees and supports sales.",
    challenges: ["Multiple decision-makers per deal", "Long sales cycles hard to attribute", "Technical products that are hard to explain"],
    solutions: ["Content mapped to each stakeholder", "CRM-connected attribution", "Clear explainer and comparison content"],
  },
];

export const industryPages = industries.filter((i) => i.hasPage);
export const getIndustry = (slug: string) => industryPages.find((i) => i.slug === slug);
export const industryHref = (i: Industry) => (i.hasPage ? `/industries/${i.slug}/` : "/contact-us/");
