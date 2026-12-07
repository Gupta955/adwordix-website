import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Hero } from "@/components/hero/Hero";
import { TrustSection } from "@/components/sections/TrustSection";
import { FutureOfSearch } from "@/components/sections/FutureOfSearch";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { IndustriesGrid } from "@/components/sections/IndustriesGrid";
import { WhiteLabelSection } from "@/components/sections/WhiteLabelSection";
import { CaseStudiesGrid } from "@/components/sections/CaseStudiesGrid";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { Testimonials } from "@/components/sections/Testimonials";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata = buildMetadata({
  title: `${siteConfig.name} | AI-Powered SEO, GEO & Digital Growth Agency`,
  description: "Adwordix is India's AI-powered digital growth agency. Win visibility on Google, AI Overviews, ChatGPT and Gemini with SEO, GEO, AEO, technical SEO and white-label SEO.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustSection />
      <FutureOfSearch />
      <ServicesGrid />
      <ProcessTimeline />
      <IndustriesGrid />
      <WhiteLabelSection />
      <CaseStudiesGrid />
      <WhyChoose />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
