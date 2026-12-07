import type { TeamMember, Testimonial } from "@/types/content";

/**
 * TEAM — ⚠️ placeholders. Replace names, roles and bios with real team members.
 * Person schema is only emitted for members where isPlaceholder is false.
 */
export const team: TeamMember[] = [
  { slug: "founder", name: "Founder Name", role: "Founder & CEO", bio: "Sets Adwordix's vision and leads strategy for key accounts. Replace with the founder's real bio, background and areas of expertise.", isPlaceholder: true },
  { slug: "head-of-seo", name: "Team Member Name", role: "Head of SEO", bio: "Leads the SEO strategy team across technical, content and authority programmes. Replace with a real bio.", isPlaceholder: true },
  { slug: "ai-search-lead", name: "Team Member Name", role: "AI Search & GEO Lead", bio: "Runs AI visibility research, prompt tracking and GEO experiments. Replace with a real bio.", isPlaceholder: true },
  { slug: "technical-lead", name: "Team Member Name", role: "Technical SEO Lead", bio: "Owns crawl, rendering, performance and migration projects. Replace with a real bio.", isPlaceholder: true },
  { slug: "content-lead", name: "Team Member Name", role: "Head of Content", bio: "Leads editorial strategy, subject-matter interviews and quality control. Replace with a real bio.", isPlaceholder: true },
  { slug: "partnerships-lead", name: "Team Member Name", role: "Agency Partnerships Manager", bio: "Manages white-label partner agencies and delivery workflows. Replace with a real bio.", isPlaceholder: true },
  { slug: "paid-media-lead", name: "Team Member Name", role: "Paid Media Lead", bio: "Manages Google Ads and paid social performance. Replace with a real bio.", isPlaceholder: true },
  { slug: "dev-lead", name: "Team Member Name", role: "Web Development Lead", bio: "Leads design and engineering for client websites. Replace with a real bio.", isPlaceholder: true },
];

export const getTeamMember = (slug: string) => team.find((m) => m.slug === slug);

/**
 * TESTIMONIALS — ⚠️ placeholders only. Never publish invented reviews.
 * Replace with real, authorised client feedback. Placeholders are visibly labelled.
 */
export const testimonials: Testimonial[] = [
  { name: "Client Name", company: "Company Name", industry: "Ecommerce", quote: "Placeholder testimonial. Replace with a real quote from an ecommerce client describing their experience and results working with Adwordix.", isPlaceholder: true },
  { name: "Client Name", company: "Agency Name", industry: "White Label Partner", quote: "Placeholder testimonial. Replace with authorised feedback from an agency partner about white-label delivery, communication and reporting.", isPlaceholder: true },
  { name: "Client Name", company: "Company Name", industry: "SaaS & Technology", quote: "Placeholder testimonial. Replace with a real quote from a SaaS client about pipeline growth and AI search visibility.", isPlaceholder: true },
  { name: "Client Name", company: "Company Name", industry: "Healthcare", quote: "Placeholder testimonial. Replace with authorised feedback from a healthcare client about local SEO and patient enquiries.", isPlaceholder: true },
];
