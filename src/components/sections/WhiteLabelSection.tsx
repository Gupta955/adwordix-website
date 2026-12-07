import { Building2, Cpu, FileBarChart2, ShieldCheck, Sparkles, UserRound, Check } from "lucide-react";
import { whiteLabelBenefits, whiteLabelFlow } from "@/content/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/utils/cn";

const flowIcons = [Building2, Sparkles, Cpu, FileBarChart2, UserRound];

/** 3D-perspective workflow: Your Agency → Adwordix → Execution → Reports → Your Client. */
export function WhiteLabelFlow() {
  return (
    <div className="relative [perspective:1400px]">
      <div className="relative [transform:rotateX(18deg)] [transform-style:preserve-3d] max-lg:[transform:none]">
        {/* flowing connector */}
        <svg aria-hidden className="absolute left-0 right-0 top-1/2 hidden h-6 w-full -translate-y-1/2 lg:block" viewBox="0 0 1000 24" preserveAspectRatio="none">
          <defs><linearGradient id="wl" x1="0" x2="1"><stop offset="0" stopColor="#665CFF" /><stop offset=".5" stopColor="#00D5FF" /><stop offset="1" stopColor="#9B7BFF" /></linearGradient></defs>
          <line x1="40" y1="12" x2="960" y2="12" stroke="url(#wl)" strokeOpacity=".3" strokeWidth="2" />
          <line x1="40" y1="12" x2="960" y2="12" stroke="url(#wl)" strokeWidth="2" strokeDasharray="6 18" className="animate-[flow_.8s_linear_infinite]" />
        </svg>
        <Reveal as="ol" stagger={0.12} className="relative grid gap-4 lg:grid-cols-5 lg:gap-6">
          {whiteLabelFlow.map((step, i) => {
            const I = flowIcons[i];
            const isUs = i === 1;
            return (
              <li key={step} className={cn("relative rounded-3xl p-6 text-center transition-transform duration-500 hover:[transform:translateZ(40px)]", isUs ? "bg-gradient-to-br from-violet/40 to-cyan/20 ring-1 ring-cyan/40 shadow-[0_30px_80px_-20px_rgba(102,92,255,.8)]" : "glass")}>
                <span className={cn("mx-auto grid size-14 place-items-center rounded-2xl", isUs ? "bg-white text-ink" : "bg-white/5 text-cyan")}>
                  <I className="size-6" aria-hidden />
                </span>
                <p className="mt-4 font-display text-sm font-semibold text-white">{step}</p>
                {isUs && <p className="mt-1 text-[11px] uppercase tracking-widest text-cyan">Invisible to clients</p>}
                {i < whiteLabelFlow.length - 1 && <span aria-hidden className="absolute -bottom-3 left-1/2 h-3 w-px bg-gradient-to-b from-cyan to-transparent lg:hidden" />}
              </li>
            );
          })}
        </Reveal>
      </div>
    </div>
  );
}

export function WhiteLabelSection() {
  return (
    <section className="section overflow-hidden" aria-labelledby="whitelabel-title">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(102,92,255,.18),transparent_60%)]" />
      <div className="container-x relative">
        <div className="glass relative overflow-hidden rounded-[2.5rem] p-8 md:p-14 lg:p-20">
          <div aria-hidden className="absolute -right-32 -top-32 size-96 rounded-full bg-cyan/20 blur-[120px]" />
          <div className="relative grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <SectionHeading id="whitelabel-title" eyebrow="White label SEO for agencies" title={"YOUR INVISIBLE\nSEO DELIVERY TEAM."} description="You focus on winning clients. We take care of the execution." />
            <Reveal className="lg:pb-2">
              <p className="font-display text-xl text-white md:text-2xl">&ldquo;You Sell. We Execute. You Own the Client. We Stay Invisible.&rdquo;</p>
              <p className="mt-3 flex items-center gap-2 text-sm text-mist"><ShieldCheck className="size-4 text-cyan" aria-hidden /> Mutual NDA signed before any client details are shared.</p>
            </Reveal>
          </div>
          <div className="relative mt-16"><WhiteLabelFlow /></div>
          <div className="relative mt-16 grid gap-10 lg:grid-cols-[2fr_1fr] lg:items-center">
            <Reveal as="ul" stagger={0.05} className="grid gap-3 sm:grid-cols-2">
              {whiteLabelBenefits.map((b) => (
                <li key={b} className="flex items-center gap-3 rounded-2xl border border-white/[.07] bg-white/[.02] px-4 py-3.5 text-sm text-white/90">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet to-cyan"><Check className="size-3.5 text-white" aria-hidden /></span>
                  {b}
                </li>
              ))}
            </Reveal>
            <Reveal className="flex flex-col gap-3 lg:items-end">
              <Button href="/white-label-seo/#partner" size="lg">Become a White Label Partner</Button>
              <Button href="/white-label-seo/" variant="ghost">How the partnership works</Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
