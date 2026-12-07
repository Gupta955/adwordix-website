import { siteConfig } from "@/config/site";
import { tickerItems } from "@/content/company";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";

export function TrustSection() {
  return (
    <section aria-label="Adwordix at a glance" className="relative border-y border-white/[.07] bg-ink-2/40">
      <div className="container-x">
        <Reveal as="ul" stagger={0.1} className="grid grid-cols-2 divide-white/[.07] lg:grid-cols-4 lg:divide-x">
          {siteConfig.stats.map((s) => (
            <li key={s.label} className="px-2 py-10 text-center lg:px-6 lg:py-14">
              <p className="font-display text-[clamp(2rem,4.4vw,3.6rem)] font-bold tracking-tight text-gradient whitespace-nowrap">
                <Counter value={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-xs uppercase tracking-[.18em] text-mist md:text-sm">{s.label}</p>
            </li>
          ))}
        </Reveal>
        {!siteConfig.statsVerified && process.env.NODE_ENV !== "production" && (
          <p className="pb-4 text-center text-[11px] text-amber-300/80">Dev note: statistics are placeholders from the brief — verify and set <code>statsVerified: true</code> in src/config/site.ts.</p>
        )}
      </div>

      {/* Ticker — platforms we optimise for (no partnership implied) */}
      <div className="relative overflow-hidden border-t border-white/[.07] py-6 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div aria-hidden className="flex w-max animate-marquee gap-14 pr-14 hover:[animation-play-state:paused]">
          {[...tickerItems, ...tickerItems].map((t, i) => (
            <span key={i} className="flex items-center gap-14 whitespace-nowrap font-display text-xl font-medium text-white/60 md:text-2xl">
              {t}
              <span className="size-1.5 rounded-full bg-gradient-to-r from-violet to-cyan" />
            </span>
          ))}
        </div>
      </div>
      <p className="container-x pb-5 text-center text-[11px] text-white/60">Platforms we optimise for. Trademarks belong to their respective owners; no affiliation or partnership is implied.</p>
    </section>
  );
}
