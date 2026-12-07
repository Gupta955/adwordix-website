import type { CaseStudy } from "@/types/content";

/**
 * CASE STUDIES
 * ⚠️ All entries below are SAMPLE PLACEHOLDERS (isSample: true). They show the
 * page structure only. Replace them with verified client results (and client
 * permission) before publishing. While isSample is true, the UI shows a
 * "Sample — replace with verified results" label and the pages are set to noindex.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "ecommerce-fashion-growth",
    isSample: true,
    client: "Sample Fashion Retailer",
    industry: "Fashion & Apparel",
    market: "United Kingdom",
    title: "Rebuilding category architecture for a D2C fashion brand",
    overview: "Placeholder project showing how a direct-to-consumer apparel store could restructure seasonal collections into evergreen categories and recover lost organic visibility.",
    challenges: ["Seasonal collection URLs discarded twice a year", "Faceted filters generating thousands of indexable URLs", "Slow, image-heavy product templates"],
    strategy: ["Evergreen category hubs with season-agnostic URLs", "Facet governance with canonical and noindex rules", "Image pipeline moved to AVIF/WebP with responsive sizes", "Trend content cluster supporting priority categories"],
    results: [
      { label: "Organic traffic", value: "+000%" },
      { label: "Keywords in top 10", value: "000 → 000" },
      { label: "Organic revenue", value: "+000%" },
    ],
    duration: "9 months (sample)",
    services: ["technical-seo", "seo-services", "content-marketing"],
    chart: [20, 22, 21, 26, 31, 35, 42, 48, 55, 61, 70, 78],
  },
  {
    slug: "saas-ai-search-visibility",
    isSample: true,
    client: "Sample B2B SaaS Platform",
    industry: "SaaS & Technology",
    market: "United States",
    title: "Earning AI search citations for a B2B software platform",
    overview: "Placeholder project illustrating a GEO and AI SEO programme for a SaaS company missing from AI-generated tool recommendations in its category.",
    challenges: ["Absent from AI assistant shortlists for core category prompts", "Inconsistent product facts across review sites", "Blog traffic not converting to demos"],
    strategy: ["Prompt library of 200 category questions tracked monthly", "Entity clean-up across review platforms and directories", "Comparison and integration page programme", "Digital PR on publications frequently cited by AI engines"],
    results: [
      { label: "AI share of voice", value: "00% → 00%" },
      { label: "Demo requests from organic", value: "+000%" },
      { label: "New referring domains", value: "000" },
    ],
    duration: "6 months (sample)",
    services: ["ai-seo", "geo-services", "content-marketing"],
    chart: [12, 14, 15, 19, 24, 28, 35, 41, 47, 52, 58, 66],
  },
  {
    slug: "healthcare-local-seo",
    isSample: true,
    client: "Sample Multi-Location Clinic",
    industry: "Healthcare",
    market: "United Arab Emirates",
    title: "Scaling local visibility for a multi-location healthcare group",
    overview: "Placeholder project demonstrating a local SEO rollout across multiple clinic locations with clinician-reviewed content.",
    challenges: ["Inconsistent Google Business Profiles across branches", "Thin location pages with duplicate content", "Low review volume versus competitors"],
    strategy: ["Profile optimisation and category alignment for each branch", "Unique location and specialty pages", "Compliant review request workflow", "AEO content for common patient questions"],
    results: [
      { label: "Map pack visibility", value: "+000%" },
      { label: "Calls from profiles", value: "+000%" },
      { label: "Appointment enquiries", value: "+000%" },
    ],
    duration: "8 months (sample)",
    services: ["local-seo", "aeo-services", "content-marketing"],
    chart: [30, 31, 34, 33, 38, 44, 49, 53, 59, 64, 69, 74],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
