/**
 * CENTRAL BRAND CONFIGURATION
 * ---------------------------------------------------------------------------
 * Every brand detail, contact detail, navigation link and social link used
 * across the site is read from this file. Edit values here, not in components.
 *
 * ⚠️  Items marked VERIFY are placeholders supplied in the brief or invented
 *     as sensible defaults. Confirm them before going live.
 */

export const siteConfig = {
  name: "Adwordix",
  legalName: "Adwordix", // VERIFY: registered company name (e.g. "Adwordix Pvt. Ltd.")
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.adwordix.com").replace(/\/$/, ""),
  positioning: "India's AI-Powered Digital Growth Agency",
  tagline: "We don't just improve rankings. We engineer digital growth.",
  altTaglines: [
    "Turn Search Visibility Into Business Growth.",
    "The Future of SEO Is Already Here.",
    "Be Everywhere Your Customers Search.",
    "Smarter SEO. Greater Visibility. Measurable Growth.",
    "From Google Rankings to AI Search Visibility.",
  ],
  description:
    "Adwordix is an AI-powered SEO and digital growth agency. We help brands win visibility on Google, AI Overviews, ChatGPT, Gemini and Perplexity with SEO, GEO, AEO, technical SEO and white-label SEO fulfilment.",
  foundingYear: 2017, // VERIFY: derived from "9+ years of experience"
  locale: "en_IN",
  twitterHandle: "", // VERIFY: e.g. "@adwordix" — leave empty to omit twitter:site

  contact: {
    email: "hello@adwordix.com", // VERIFY
    partnersEmail: "partners@adwordix.com", // VERIFY
    careersEmail: "careers@adwordix.com", // VERIFY
    phone: "+91 00000 00000", // VERIFY: replace with real number
    phoneHref: "tel:+910000000000", // VERIFY
    address: {
      street: "", // VERIFY
      city: "New Delhi", // VERIFY
      region: "Delhi", // VERIFY
      postalCode: "", // VERIFY
      country: "IN",
      countryName: "India",
    },
    hours: "Mon–Sat, 9:30 AM – 7:00 PM IST",
  },

  /** VERIFY: replace with your real profile URLs. Remove an entry to hide it. */
  social: [
    { name: "LinkedIn", href: "https://www.linkedin.com/company/adwordix", icon: "linkedin" },
    { name: "Facebook", href: "https://www.facebook.com/adwordix", icon: "facebook" },
    { name: "Instagram", href: "https://www.instagram.com/adwordix", icon: "instagram" },
    { name: "YouTube", href: "https://www.youtube.com/@adwordix", icon: "youtube" },
  ] as const,

  /**
   * Company statistics shown on the homepage.
   * VERIFY: these figures came from the brief as "suggested initial content,
   * to be verified before publishing". Keep `statsVerified` false until each
   * figure is confirmed; while false, a small note is shown under the stats.
   */
  statsVerified: false,
  stats: [
    { value: 9, suffix: "+", label: "Years of Experience", decimals: 0, prefix: "" },
    { value: 15000, suffix: "+", label: "Customers Served", decimals: 0, prefix: "" },
    { value: 82.6, suffix: "M+", label: "Leads Generated", decimals: 1, prefix: "" },
    { value: 307.8, suffix: "M+", label: "Revenue Influenced", decimals: 1, prefix: "$" },
  ],

  targetMarkets: ["United States", "United Kingdom", "United Arab Emirates", "Canada", "Australia", "India"],
  audit: { cta: "Get a Free SEO Audit", href: "/contact-us/#audit" },
};

export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us/", children: [
    { label: "About Adwordix", href: "/about-us/", description: "Our story, approach and values" },
    { label: "Our Team", href: "/our-team/", description: "The people behind the growth" },
    { label: "Careers", href: "/careers/", description: "Build the future of search with us" },
  ]},
  { label: "Services", href: "/services/" }, // children filled from content/services
  { label: "Industries", href: "/industries/" }, // children filled from content/industries
  { label: "Case Studies", href: "/case-studies/" },
  { label: "White Label SEO", href: "/white-label-seo/" },
  { label: "Resources", href: "/resources/", children: [
    { label: "Blog", href: "/blog/", description: "Insights on SEO, GEO and AI search" },
    { label: "SEO Resources", href: "/resources/", description: "Guides, checklists and free tools" },
    { label: "FAQs", href: "/faqs/", description: "Answers to common questions" },
  ]},
  { label: "Contact", href: "/contact-us/" },
];

export const footerNav = {
  company: [
    { label: "About Us", href: "/about-us/" },
    { label: "Our Team", href: "/our-team/" },
    { label: "Careers", href: "/careers/" },
    { label: "Contact Us", href: "/contact-us/" },
  ],
  services: [
    { label: "SEO", href: "/seo-services/" },
    { label: "AI SEO", href: "/ai-seo/" },
    { label: "GEO", href: "/geo-services/" },
    { label: "AEO", href: "/aeo-services/" },
    { label: "Technical SEO", href: "/technical-seo/" },
    { label: "Local SEO", href: "/local-seo/" },
    { label: "White Label SEO", href: "/white-label-seo/" },
    { label: "Google Ads", href: "/google-ads/" },
  ],
  resources: [
    { label: "Blog", href: "/blog/" },
    { label: "SEO Guides", href: "/resources/#guides" },
    { label: "Case Studies", href: "/case-studies/" },
    { label: "SEO Tools", href: "/resources/#tools" },
    { label: "FAQs", href: "/faqs/" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy/" },
    { label: "Terms and Conditions", href: "/terms-and-conditions/" },
    { label: "Cookie Policy", href: "/cookie-policy/" },
  ],
};

/** Options used by the lead forms. */
export const formOptions = {
  countries: [...siteConfig.targetMarkets, "Other"],
  clientVolumes: ["1–5 clients / month", "6–15 clients / month", "16–40 clients / month", "40+ clients / month"],
};
