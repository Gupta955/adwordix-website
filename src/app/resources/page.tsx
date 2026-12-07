import Link from "next/link";
import { ArrowUpRight, BookOpen, Wrench } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { resources } from "@/content/company";
import { sortedPosts } from "@/content/blog";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { AuditSection } from "@/components/sections/AuditSection";

export const metadata = buildMetadata({
  title: "Free SEO Resources, Guides & Tools",
  description: "Free SEO guides, AI search frameworks and a curated list of trusted tools for technical SEO, structured data and performance — from Adwordix.",
  path: "/resources/",
});

export default function ResourcesPage() {
  return (
    <>
      <PageHero compact crumbs={[{ name: "Resources", path: "/resources/" }]} eyebrow="Resources" title={"Guides and tools for\nsmarter search growth."} sub="Practical frameworks from our team and the free tools we use every day." primary={{ label: "Read the blog", href: "/blog/" }} visual={false} />

      <section id="guides" className="section !pt-0 scroll-mt-24" aria-labelledby="guides-title">
        <div className="container-x">
          <SectionHeading id="guides-title" eyebrow="SEO guides" title="IN-DEPTH GUIDES." />
          <Reveal as="ul" stagger={0.08} className="mt-12 grid gap-4 md:grid-cols-3">
            {resources.guides.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="group glass glow-border flex h-full flex-col rounded-3xl p-7">
                  <BookOpen className="size-6 text-lilac" aria-hidden />
                  <h3 className="mt-6 font-display text-xl font-semibold text-white">{g.title}</h3>
                  <p className="mt-2 flex-1 text-mist">{g.text}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-white/70 group-hover:text-cyan">Read guide <ArrowUpRight className="size-4" aria-hidden /></span>
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="tools" className="section !pt-0 scroll-mt-24" aria-labelledby="tools-title">
        <div className="container-x">
          <SectionHeading id="tools-title" eyebrow="SEO tools" title="FREE TOOLS WE TRUST." description="Independent, free tools from search engines and standards bodies. External links — no affiliation implied." />
          <Reveal as="ul" stagger={0.05} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resources.tools.map((t) => (
              <li key={t.href}>
                <a href={t.href} target="_blank" rel="noopener noreferrer" className="group glass flex h-full items-start gap-4 rounded-2xl p-6 hover:border-cyan/40">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/5"><Wrench className="size-5 text-cyan" aria-hidden /></span>
                  <span>
                    <span className="flex items-center gap-1 font-display font-semibold text-white">{t.title} <ArrowUpRight className="size-3.5 opacity-50 group-hover:opacity-100" aria-hidden /><span className="sr-only">(opens in a new tab)</span></span>
                    <span className="mt-1 block text-sm text-mist">{t.text}</span>
                  </span>
                </a>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section !pt-0" aria-labelledby="latest-title">
        <div className="container-x">
          <h2 id="latest-title" className="font-display text-2xl font-semibold text-white">Latest from the blog</h2>
          <ul className="mt-6 divide-y divide-white/[.07] border-y border-white/[.07]">
            {sortedPosts.slice(0, 5).map((p) => (
              <li key={p.slug}><Link href={`/blog/${p.slug}/`} className="flex items-center justify-between gap-4 py-5 text-white hover:text-cyan"><span>{p.title}</span><ArrowUpRight className="size-4 shrink-0" aria-hidden /></Link></li>
            ))}
          </ul>
        </div>
      </section>
      <AuditSection />
    </>
  );
}
