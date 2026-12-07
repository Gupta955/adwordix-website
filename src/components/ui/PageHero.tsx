import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { SplitHeadline } from "./SplitHeadline";
import { Button } from "./Button";
import { CssOrb } from "@/components/3d/CssOrb";
import { siteConfig } from "@/config/site";
import { cn } from "@/utils/cn";

type Props = {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  sub?: string;
  primary?: { label: string; href: string } | null;
  secondary?: { label: string; href: string } | null;
  visual?: React.ReactNode | false;
  compact?: boolean;
  children?: React.ReactNode;
};

/** Inner-page hero: breadcrumbs, H1 with split reveal, CTAs and a lightweight 3D visual. */
export function PageHero({ crumbs, eyebrow, title, sub, primary = { label: siteConfig.audit.cta, href: siteConfig.audit.href }, secondary, visual, compact, children }: Props) {
  return (
    <section className={cn("relative isolate overflow-hidden noise", compact ? "pt-36 pb-14 md:pt-44 md:pb-20" : "pt-36 pb-20 md:pt-44 md:pb-28")}>
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute -left-32 top-0 h-[460px] w-[460px] rounded-full bg-violet/25 blur-[130px]" />
        <div className="absolute right-0 top-40 h-[380px] w-[380px] rounded-full bg-cyan/10 blur-[130px]" />
      </div>
      <div className={cn("container-x grid items-center gap-12", visual !== false && "lg:grid-cols-[1.35fr_1fr]")}>
        <div>
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow mt-10">{eyebrow}</p>
          <SplitHeadline
            as="h1"
            text={title}
            onScroll={false}
            delay={0.1}
            className="mt-6 font-display text-[length:var(--text-display-md)] font-bold leading-[1] tracking-[-0.03em] text-white lg:text-[clamp(2.5rem,4.6vw,4.4rem)]"
          />
          {sub && <p className="mt-7 max-w-2xl text-lg leading-relaxed text-mist animate-[fade-up_1s_.4s_both]">{sub}</p>}
          {(primary || secondary) && (
            <div className="mt-10 flex flex-col gap-4 sm:flex-row animate-[fade-up_1s_.55s_both]">
              {primary && <Button href={primary.href} size="lg">{primary.label}</Button>}
              {secondary && <Button href={secondary.href} variant="ghost" size="lg">{secondary.label}</Button>}
            </div>
          )}
          {children}
        </div>
        {visual !== false && <div className="hidden lg:block">{visual ?? <CssOrb size="md" />}</div>}
      </div>
    </section>
  );
}
