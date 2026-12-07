export type IconName =
  | "search" | "sparkles" | "network" | "message" | "cpu" | "map-pin" | "eye-off" | "link"
  | "pen" | "target" | "share" | "code" | "shopping" | "shirt" | "landmark" | "plane"
  | "building" | "heart" | "truck" | "clapperboard" | "briefcase" | "layers" | "bar-chart"
  | "rocket" | "shield" | "users" | "compass" | "gauge" | "globe" | "brain" | "file-text" | "trending";

export type FAQ = { q: string; a: string };

export type SEOMeta = { title: string; description: string };

export type Service = {
  slug: string;              // URL segment, e.g. "seo-services"
  name: string;              // "Advanced SEO"
  shortName: string;         // "SEO"
  icon: IconName;
  summary: string;           // one-liner for cards
  seo: SEOMeta;
  hero: { headline: string; sub: string };
  intro: string[];           // 2-3 paragraphs
  outcomes: { label: string; text: string }[]; // 3 outcome statements (no fake numbers)
  features: { title: string; text: string }[]; // 6 capabilities
  deliverables: string[];
  process: { title: string; text: string }[];  // 4 steps
  idealFor: string[];
  faqs: FAQ[];
  related: string[];         // slugs
  accent: "violet" | "cyan" | "lilac";
};

export type Industry = {
  slug: string;              // "ecommerce-seo" (under /industries/)
  name: string;              // "Ecommerce"
  icon: IconName;
  hasPage: boolean;
  summary: string;
  challenges: string[];
  solutions: string[];
  seo?: SEOMeta;
  hero?: { headline: string; sub: string };
  intro?: string[];
  playbook?: { title: string; text: string }[];
  keyServices?: string[];    // service slugs
  faqs?: FAQ[];
};

export type CaseStudy = {
  slug: string;
  isSample: boolean;         // true = placeholder content, replace with verified results
  client: string;
  industry: string;
  market: string;
  title: string;
  overview: string;
  challenges: string[];
  strategy: string[];
  results: { label: string; value: string }[];
  duration: string;
  services: string[];
  chart: number[];           // monthly index values for the growth chart
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;              // ISO
  updated?: string;
  author: string;            // team member slug
  category: string;
  readMinutes: number;
  body: string;              // trusted HTML authored in-repo
};

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  bio: string;
  isPlaceholder: boolean;
  linkedin?: string;
};

export type Testimonial = {
  name: string;
  company: string;
  industry: string;
  quote: string;
  image?: string;            // only if authorised
  isPlaceholder: boolean;
};
