import { Clock, Mail, MapPin, Phone, Handshake } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { AuditSection, serviceNames } from "@/components/sections/AuditSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { faqGroups } from "@/content/faqs";

export const metadata = buildMetadata({
  title: "Contact Adwordix: Get a Free SEO Audit",
  description: "Talk to Adwordix about SEO, AI search, GEO, white-label partnerships or a new website. Request a free SEO audit or send us a message.",
  path: "/contact-us/",
});

export default function ContactPage() {
  const c = siteConfig.contact;
  const info = [
    { icon: Mail, label: "Email", value: c.email, href: `mailto:${c.email}` },
    { icon: Phone, label: "Phone", value: c.phone, href: c.phoneHref },
    { icon: Handshake, label: "Agency partnerships", value: c.partnersEmail, href: `mailto:${c.partnersEmail}` },
    { icon: MapPin, label: "Office", value: [c.address.street, c.address.city, c.address.countryName].filter(Boolean).join(", ") },
    { icon: Clock, label: "Hours", value: c.hours },
  ];
  return (
    <>
      <PageHero crumbs={[{ name: "Contact Us", path: "/contact-us/" }]} eyebrow="Contact" title={"Let's build your\ngrowth engine."} sub="Tell us where you want to grow. A strategist — not a salesperson — will reply within one business day." primary={{ label: "Request a free audit", href: "#audit" }} secondary={{ label: "Send a message", href: "#message" }} visual={false} />

      <section id="message" className="section !pt-0 scroll-mt-24" aria-labelledby="message-title">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading id="message-title" eyebrow="Get in touch" title="SEND US A MESSAGE." />
            <Reveal as="ul" stagger={0.06} className="mt-10 space-y-3">
              {info.map((i) => (
                <li key={i.label} className="glass flex items-center gap-4 rounded-2xl p-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet/50 to-cyan/30"><i.icon className="size-5 text-white" aria-hidden /></span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/60">{i.label}</p>
                    {i.href ? <a href={i.href} className="text-white hover:text-cyan">{i.value}</a> : <p className="text-white">{i.value}</p>}
                  </div>
                </li>
              ))}
            </Reveal>
          </div>
          <div className="glass rounded-[2rem] p-6 sm:p-10"><ContactForm services={serviceNames} /></div>
        </div>
      </section>

      <AuditSection />

      <section className="section !pt-0" aria-labelledby="contact-faq">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading id="contact-faq" eyebrow="Before you reach out" title="QUICK ANSWERS." />
          <FAQAccordion items={faqGroups[0].items} />
        </div>
      </section>
    </>
  );
}
