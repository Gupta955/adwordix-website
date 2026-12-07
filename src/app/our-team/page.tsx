import { buildMetadata, personSchema } from "@/lib/seo";
import { team } from "@/content/people";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { SocialIcon } from "@/components/ui/Icon";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata = buildMetadata({
  title: "Our Team: SEO, AI Search & Growth Specialists",
  description: "Meet the Adwordix team of SEO strategists, technical specialists, AI search analysts, content leads and partnership managers.",
  path: "/our-team/",
});

export default function TeamPage() {
  const real = team.filter((m) => !m.isPlaceholder);
  return (
    <>
      <PageHero crumbs={[{ name: "About Us", path: "/about-us/" }, { name: "Our Team", path: "/our-team/" }]} eyebrow="Our team" title={"The people behind\nthe growth."} sub="Specialists across technical SEO, content, authority, AI search, paid media and engineering — working as one team on your goals." primary={{ label: "We're hiring", href: "/careers/" }} visual={false} />
      <section className="section !pt-0" aria-label="Team members">
        <Reveal as="ul" stagger={0.06} className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <li key={m.slug}>
              <TiltCard as="article" className="glass glow-border h-full rounded-3xl p-6">
                <div aria-hidden className="relative grid aspect-square place-items-center overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_30%_20%,rgba(155,123,255,.55),transparent_60%),radial-gradient(circle_at_80%_90%,rgba(0,213,255,.35),transparent_55%)]">
                  <span className="font-display text-6xl font-bold text-white/80">{m.role.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>
                  {m.isPlaceholder && <span className="absolute left-3 top-3 rounded-full border border-amber-300/30 bg-amber-300/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-200">Placeholder</span>}
                </div>
                <h2 className="mt-5 font-display text-lg font-semibold text-white">{m.name}</h2>
                <p className="text-sm text-cyan">{m.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-mist">{m.bio}</p>
                {m.linkedin && <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`} className="mt-4 inline-grid size-9 place-items-center rounded-full border border-white/10 text-white/60 hover:text-cyan"><SocialIcon name="linkedin" className="size-4" /></a>}
              </TiltCard>
            </li>
          ))}
        </Reveal>
      </section>
      <FinalCTA use3D={false} title={"WORK WITH A TEAM THAT\nOBSESSES OVER GROWTH."} />
      {real.length > 0 && <JsonLd data={real.map((m) => personSchema(m))} />}
    </>
  );
}
