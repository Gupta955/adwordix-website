import { Briefcase, MapPin, Mail } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { careers, values } from "@/content/company";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = buildMetadata({
  title: "Careers at Adwordix: Build the Future of Search",
  description: "Join Adwordix as an SEO strategist, technical SEO specialist, AI search analyst or content writer. Hybrid and remote roles working with international clients.",
  path: "/careers/",
});

export default function CareersPage() {
  const mail = (role: string) => `mailto:${siteConfig.contact.careersEmail}?subject=${encodeURIComponent(`Application: ${role}`)}`;
  return (
    <>
      <PageHero crumbs={[{ name: "About Us", path: "/about-us/" }, { name: "Careers", path: "/careers/" }]} eyebrow="Careers" title={"Help define how brands\nare found next."} sub={careers.intro} primary={{ label: "View open roles", href: "#roles" }} visual={false} />

      <section className="section !pt-0" aria-labelledby="perks-title">
        <div className="container-x">
          <SectionHeading id="perks-title" eyebrow="Why Adwordix" title="LIFE ON THE TEAM." />
          <Reveal as="ul" stagger={0.08} className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {careers.perks.map((p) => (
              <li key={p.title} className="glass glow-border rounded-3xl p-7">
                <h3 className="font-display text-xl font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-mist">{p.text}</p>
              </li>
            ))}
          </Reveal>
          <ul className="mt-8 flex flex-wrap gap-2">
            {values.map((v) => <li key={v.title} className="rounded-full border border-white/10 px-4 py-2 text-sm text-mist">{v.title}</li>)}
          </ul>
        </div>
      </section>

      <section id="roles" className="section !pt-0 scroll-mt-24" aria-labelledby="roles-title">
        <div className="container-x">
          <SectionHeading id="roles-title" eyebrow="Open roles" title="CURRENT OPENINGS." />
          {careers.roles.length > 0 ? (
            <Reveal as="ul" stagger={0.06} className="mt-12 divide-y divide-white/[.07] border-y border-white/[.07]">
              {careers.roles.map((r) => (
                <li key={r.title} className="group flex flex-col gap-4 py-7 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-white group-hover:text-gradient">{r.title}</h3>
                    <p className="mt-2 flex flex-wrap gap-4 text-sm text-mist">
                      <span className="flex items-center gap-1.5"><Briefcase className="size-4" aria-hidden />{r.team} · {r.type}</span>
                      <span className="flex items-center gap-1.5"><MapPin className="size-4" aria-hidden />{r.location}</span>
                    </p>
                  </div>
                  <a href={mail(r.title)} className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-cyan hover:text-cyan md:self-auto">
                    <Mail className="size-4" aria-hidden /> Apply by email
                  </a>
                </li>
              ))}
            </Reveal>
          ) : (
            <p className="mt-10 text-mist">No open roles right now — but we&apos;re always happy to hear from great people.</p>
          )}
          <p className="mt-10 text-mist">Don&apos;t see your role? Send your CV and portfolio to <a className="text-cyan underline underline-offset-4" href={`mailto:${siteConfig.contact.careersEmail}`}>{siteConfig.contact.careersEmail}</a>.</p>
        </div>
      </section>
    </>
  );
}
