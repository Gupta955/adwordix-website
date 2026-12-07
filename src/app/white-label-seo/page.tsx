import { ShieldCheck, EyeOff, FileBarChart2, UserRound } from "lucide-react";
import { getService } from "@/content/services";
import { buildMetadata, serviceSchema } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { ServiceBody } from "@/components/services/ServiceBody";
import { WhiteLabelFlow } from "@/components/sections/WhiteLabelSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";

const s = getService("white-label-seo")!;

export const metadata = buildMetadata({ title: s.seo.title, description: s.seo.description, path: "/white-label-seo/" });

const partnerServices = ["Technical SEO", "On-page SEO", "Content Writing", "Link Building", "Local SEO", "AI SEO / GEO", "SEO Audits", "Reporting", "Google Ads"];

const pillars = [
  { icon: ShieldCheck, title: "NDA-protected", text: "Mutual NDA before any client information changes hands." },
  { icon: EyeOff, title: "Fully invisible", text: "No Adwordix branding anywhere — documents, reports or file metadata." },
  { icon: UserRound, title: "No client contact", text: "We work only with your team unless you invite us onto a call as your staff." },
  { icon: FileBarChart2, title: "White-label reports", text: "Monthly reports in your branding, ready to forward." },
];

export default function WhiteLabelPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", path: "/services/" }, { name: "White Label SEO", path: "/white-label-seo/" }]}
        eyebrow="White label SEO for agencies"
        title={s.hero.headline}
        sub={s.hero.sub}
        primary={{ label: "Become a White Label Partner", href: "#partner" }}
        secondary={{ label: "See how it works", href: "#workflow" }}
        visual={false}
      />

      <section id="workflow" className="section !pt-0 scroll-mt-24" aria-labelledby="wf-title">
        <div className="container-x">
          <SectionHeading id="wf-title" eyebrow="The workflow" title={"YOUR BRAND IN FRONT.\nOUR TEAM BEHIND IT."} />
          <div className="mt-14"><WhiteLabelFlow /></div>
          <Reveal as="ul" stagger={0.08} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => (
              <li key={p.title} className="glass glow-border rounded-3xl p-6">
                <p.icon className="size-6 text-cyan" aria-hidden />
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-sm text-mist">{p.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <ServiceBody service={s} />

      <section id="partner" className="section scroll-mt-24" aria-labelledby="partner-title">
        <div className="container-x">
          <div className="glass relative overflow-hidden rounded-[2.5rem] p-6 sm:p-10 lg:p-14">
            <div aria-hidden className="absolute -right-24 -top-24 size-80 rounded-full bg-cyan/20 blur-[110px]" />
            <div className="relative grid gap-12 lg:grid-cols-[1fr_1.6fr]">
              <div>
                <SectionHeading id="partner-title" eyebrow="Partner with us" title={"BECOME A WHITE\nLABEL PARTNER."} description="Tell us about your agency. We'll set up an NDA and an intro call to agree workflows, pricing and capacity." />
                <p className="mt-8 text-sm text-mist">Prefer email? <a className="text-cyan underline underline-offset-4" href={`mailto:${siteConfig.contact.partnersEmail}`}>{siteConfig.contact.partnersEmail}</a></p>
              </div>
              <PartnerForm services={partnerServices} />
            </div>
          </div>
        </div>
      </section>

      <FAQSection items={s.faqs} title={"WHITE LABEL\nQUESTIONS."} />
      <FinalCTA use3D={false} title={"READY TO SCALE YOUR\nAGENCY'S SEO DELIVERY?"} text="Keep your clients, your brand and your margins. We'll handle the execution." />
      <JsonLd data={serviceSchema({ name: "White Label SEO", description: s.seo.description, path: "/white-label-seo/", serviceType: "White label SEO fulfilment" })} />
    </>
  );
}
