import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { values } from "@/content/company";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Button } from "@/components/ui/Button";

export const metadata = buildMetadata({
  title: "About Adwordix: India's AI-Powered Digital Growth Agency",
  description: "Adwordix is an AI-powered SEO and digital growth agency helping brands across the US, UK, UAE, Canada, Australia and India win visibility in classic and AI search.",
  path: "/about-us/",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About Us", path: "/about-us/" }]}
        eyebrow="About Adwordix"
        title={"We don't just improve rankings.\nWe engineer digital growth."}
        sub={`${siteConfig.name} is ${siteConfig.positioning} — a team of strategists, engineers and writers building visibility for brands wherever their customers search.`}
        secondary={{ label: "Meet the team", href: "/our-team/" }}
      />

      <section className="section !pt-6" aria-labelledby="story-title">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <SectionHeading id="story-title" eyebrow="Our story" title={"BUILT FOR THE NEXT\nERA OF SEARCH."} />
          <Reveal className="space-y-5 text-lg leading-relaxed text-mist">
            <p>Adwordix started with a simple belief: SEO should be judged by business outcomes, not by vanity rankings in a spreadsheet. That principle still shapes every roadmap we write.</p>
            <p>Search has changed more in the last few years than in the previous decade. Customers now discover brands through ranked results, AI Overviews, chat assistants and generative answers. We built our methodology to win across all of them — combining technical depth, genuine content expertise and AI-assisted research, always directed by experienced people.</p>
            <p>Today we work with in-house marketing teams and partner agencies across {siteConfig.targetMarkets.slice(0, -1).join(", ")} and {siteConfig.targetMarkets.at(-1)}.</p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Company figures" className="border-y border-white/[.07] bg-ink-2/40">
        <ul className="container-x grid grid-cols-2 lg:grid-cols-4">
          {siteConfig.stats.map((s) => (
            <li key={s.label} className="py-12 text-center">
              <p className="font-display text-4xl font-bold text-gradient md:text-5xl"><Counter value={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} /></p>
              <p className="mt-2 text-xs uppercase tracking-widest text-mist">{s.label}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="container-x">
          <SectionHeading id="values-title" eyebrow="What we value" title="HOW WE WORK." />
          <Reveal as="ul" stagger={0.08} className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.title} className="glass glow-border rounded-3xl p-7">
                <span className="font-display text-sm text-cyan">0{i + 1}</span>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">{v.title}</h3>
                <p className="mt-2 text-mist">{v.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <WhyChoose />

      <section className="section !pt-0" aria-label="Next steps">
        <div className="container-x grid gap-4 md:grid-cols-3">
          {[
            { t: "Meet the people", d: "The strategists and engineers behind your growth.", h: "/our-team/", c: "Our team" },
            { t: "Join the team", d: "Help define how brands are found in the AI era.", h: "/careers/", c: "Careers" },
            { t: "For agencies", d: "Scale SEO delivery under your own brand.", h: "/white-label-seo/", c: "White label SEO" },
          ].map((x) => (
            <Reveal key={x.h} className="glass rounded-3xl p-7">
              <h2 className="font-display text-xl font-semibold text-white">{x.t}</h2>
              <p className="mt-2 text-mist">{x.d}</p>
              <Link href={x.h} className="mt-5 inline-block text-sm font-semibold text-cyan">{x.c} →</Link>
            </Reveal>
          ))}
        </div>
        <div className="container-x mt-10 text-center"><Button href="/contact-us/">Start a conversation</Button></div>
      </section>
      <FinalCTA use3D={false} />
    </>
  );
}
