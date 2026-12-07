import { notFound } from "next/navigation";
import { services, getService } from "@/content/services";
import { buildMetadata, serviceSchema } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { ServiceVisual } from "@/components/services/ServiceVisual";
import { ServiceBody } from "@/components/services/ServiceBody";
import { AuditSection } from "@/components/sections/AuditSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd } from "@/components/seo/JsonLd";

/** Dedicated pages (e.g. /white-label-seo/) are excluded and have their own route. */
const DEDICATED = new Set(["white-label-seo"]);

export const dynamicParams = false;
export function generateStaticParams() {
  return services.filter((s) => !DEDICATED.has(s.slug)).map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }) {
  const s = getService((await params).service);
  if (!s) return {};
  return buildMetadata({ title: s.seo.title, description: s.seo.description, path: `/${s.slug}/` });
}

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const s = getService((await params).service);
  if (!s || DEDICATED.has(s.slug)) notFound();
  const path = `/${s.slug}/`;
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", path: "/services/" }, { name: s.name, path }]}
        eyebrow={s.name}
        title={s.hero.headline}
        sub={s.hero.sub}
        primary={{ label: "Get a Free Audit", href: "#audit" }}
        secondary={{ label: "Talk to a strategist", href: "/contact-us/" }}
        visual={<ServiceVisual icon={s.icon} labels={s.features.map((f) => f.title)} />}
      />
      <ServiceBody service={s} />
      <AuditSection defaultService={s.name} title={`START WITH A FREE\n${s.shortName.toUpperCase()} AUDIT.`} />
      <FAQSection items={s.faqs} title={`${s.shortName.toUpperCase()}\nQUESTIONS, ANSWERED.`} />
      <FinalCTA use3D={false} />
      <JsonLd data={serviceSchema({ name: s.name, description: s.seo.description, path })} />
    </>
  );
}
