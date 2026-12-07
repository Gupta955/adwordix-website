import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { services } from "@/content/services";
import { industryPages } from "@/content/industries";
import { caseStudies } from "@/content/case-studies";
import { sortedPosts, BLOG_PAGE_SIZE } from "@/content/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${siteConfig.url}${p}`;
  const now = new Date();
  const staticPages: [string, number][] = [
    ["/", 1], ["/about-us/", 0.7], ["/our-team/", 0.5], ["/contact-us/", 0.8], ["/careers/", 0.4],
    ["/services/", 0.9], ["/industries/", 0.7], ["/case-studies/", 0.7], ["/blog/", 0.7], ["/resources/", 0.6], ["/faqs/", 0.6],
    ["/privacy-policy/", 0.2], ["/terms-and-conditions/", 0.2], ["/cookie-policy/", 0.2],
  ];
  const blogPages = Math.ceil(sortedPosts.length / BLOG_PAGE_SIZE);
  return [
    ...staticPages.map(([p, priority]) => ({ url: u(p), lastModified: now, changeFrequency: "monthly" as const, priority })),
    ...services.map((s) => ({ url: u(`/${s.slug}/`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...industryPages.map((i) => ({ url: u(`/industries/${i.slug}/`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    // Sample case studies are noindex, so they are excluded until replaced with verified ones
    ...caseStudies.filter((c) => !c.isSample).map((c) => ({ url: u(`/case-studies/${c.slug}/`), lastModified: now, priority: 0.6 })),
    ...sortedPosts.map((p) => ({ url: u(`/blog/${p.slug}/`), lastModified: new Date(p.updated || p.date), changeFrequency: "yearly" as const, priority: 0.6 })),
    ...Array.from({ length: Math.max(0, blogPages - 1) }, (_, i) => ({ url: u(`/blog/page/${i + 2}/`), lastModified: now, priority: 0.3 })),
  ];
}
