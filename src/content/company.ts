/** Homepage + about-page content blocks that aren't collections. Edit freely. */

export const searchPillars = [
  { id: "traditional", title: "Traditional Search", kicker: "Rank", items: ["Google rankings", "Organic visibility", "Keyword optimisation"], detail: "The foundation still matters: crawlable sites, intent-matched pages and authority remain how most journeys begin.", href: "/seo-services/" },
  { id: "ai", title: "AI Search", kicker: "Be cited", items: ["ChatGPT visibility", "Gemini visibility", "AI Overview visibility", "AI-driven discovery"], detail: "Assistants now summarise the web before anyone clicks. Your brand needs to be part of that summary.", href: "/ai-seo/" },
  { id: "generative", title: "Generative Search", kicker: "Be the answer", items: ["GEO", "AEO", "Entity optimisation", "Structured content"], detail: "Generative engines compose answers from trusted, structured sources. We engineer you into them.", href: "/geo-services/" },
];

export const processSteps = [
  { n: "01", title: "Discover", text: "Business analysis, website audit and competitor research.", icon: "compass" },
  { n: "02", title: "Strategize", text: "Keyword research, audience mapping and SEO roadmap.", icon: "target" },
  { n: "03", title: "Optimize", text: "Technical SEO, on-page improvements and content optimization.", icon: "gauge" },
  { n: "04", title: "Build Authority", text: "Digital PR, link building and brand authority development.", icon: "shield" },
  { n: "05", title: "Measure", text: "Traffic, keyword rankings, conversions and performance reporting.", icon: "bar-chart" },
  { n: "06", title: "Scale", text: "Continuous improvements and expansion into new opportunities.", icon: "rocket" },
] as const;

export const whyChoose = [
  { title: "AI-Powered SEO Strategies", text: "Machine-assisted research and analysis, directed by senior strategists.", icon: "brain" },
  { title: "Data-Driven Decisions", text: "Every priority backed by crawl, analytics and market data.", icon: "bar-chart" },
  { title: "Experienced SEO Professionals", text: "Specialists across technical, content, authority and AI search.", icon: "users" },
  { title: "Advanced Technical Expertise", text: "Engineers comfortable with JavaScript frameworks and large sites.", icon: "cpu" },
  { title: "Transparent Reporting", text: "Plain-language reports tied to leads and revenue.", icon: "file-text" },
  { title: "Customized SEO Roadmaps", text: "No templates. Plans built for your market and resources.", icon: "compass" },
  { title: "International Market Experience", text: "Campaigns across the US, UK, UAE, Canada, Australia and India.", icon: "globe" },
  { title: "Long-Term Growth Approach", text: "Durable tactics that compound rather than spike and fade.", icon: "trending" },
] as const;

export const whiteLabelFlow = ["Your Agency", "Adwordix", "SEO Execution", "White Label Reports", "Your Client"];

export const whiteLabelBenefits = [
  "100% White Label Delivery",
  "NDA-Protected Partnerships",
  "No Direct Client Communication",
  "Dedicated Account Manager",
  "Agency-Friendly Pricing",
  "Technical and Content SEO Support",
  "Flexible Fulfillment Capacity",
];

export const tickerItems = ["Google", "ChatGPT", "Gemini", "Perplexity", "Google AI Overview", "Bing", "Search Engines", "Answer Engines"];

export const values = [
  { title: "Evidence over opinion", text: "We test, measure and let data settle debates." },
  { title: "Radical transparency", text: "You see what we do, why we do it and what it achieved." },
  { title: "Craft and curiosity", text: "Search changes constantly. We stay students of it." },
  { title: "Partnership mindset", text: "We succeed only when your business grows." },
];

export const careers = {
  intro: "We're building a team of strategists, engineers and writers who want to define how brands are discovered in the age of AI search.",
  perks: [
    { title: "Learn at the frontier", text: "Work on GEO, AEO and AI search before they become mainstream." },
    { title: "Flexible working", text: "Hybrid and remote-friendly roles with focus time protected." },
    { title: "Growth budget", text: "Annual allowance for courses, certifications and conferences." },
    { title: "International clients", text: "Projects across six major markets and many industries." },
  ],
  /** ⚠️ Example roles — edit to reflect actual openings, or empty the array to show the 'no open roles' state. */
  roles: [
    { title: "Senior SEO Strategist", team: "SEO", location: "Hybrid / Remote (India)", type: "Full-time" },
    { title: "Technical SEO Specialist", team: "Technical", location: "Hybrid / Remote (India)", type: "Full-time" },
    { title: "AI Search (GEO) Analyst", team: "AI Search", location: "Remote", type: "Full-time" },
    { title: "SEO Content Writer", team: "Content", location: "Remote", type: "Full-time / Contract" },
  ],
};

export const resources = {
  guides: [
    { title: "What Is Generative Engine Optimization?", text: "A practical framework for growing your share of AI answers.", href: "/blog/what-is-generative-engine-optimization/" },
    { title: "The Technical SEO Checklist", text: "Prioritised checks for crawling, rendering and Core Web Vitals.", href: "/blog/technical-seo-checklist/" },
    { title: "White Label SEO for Agencies", text: "How to scale SEO delivery without hiring.", href: "/blog/white-label-seo-guide-for-agencies/" },
  ],
  /** Free, reputable third-party tools (external links, no affiliation implied). */
  tools: [
    { title: "Google Search Console", text: "Indexing, performance and Core Web Vitals data from Google.", href: "https://search.google.com/search-console" },
    { title: "PageSpeed Insights", text: "Lab and field performance data for any URL.", href: "https://pagespeed.web.dev/" },
    { title: "Rich Results Test", text: "Validate structured data eligibility for Google.", href: "https://search.google.com/test/rich-results" },
    { title: "Schema Markup Validator", text: "Check any schema.org markup for errors.", href: "https://validator.schema.org/" },
    { title: "Bing Webmaster Tools", text: "Indexing and SEO reports for Bing and Copilot.", href: "https://www.bing.com/webmasters" },
    { title: "Google Trends", text: "Compare search interest over time and by region.", href: "https://trends.google.com/" },
  ],
  checklists: [
    "Technical SEO launch checklist",
    "Content brief template",
    "AI visibility prompt tracking sheet",
    "Website migration checklist",
  ],
};
