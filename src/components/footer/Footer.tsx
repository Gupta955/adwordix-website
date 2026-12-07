import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerNav, siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/Icon";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

const Col = ({ title, links }: { title: string; links: { label: string; href: string }[] }) => (
  <div>
    <h2 className="font-display text-xs font-semibold uppercase tracking-[.2em] text-white/50">{title}</h2>
    <ul className="mt-5 space-y-3">
      {links.map((l) => (
        <li key={l.href + l.label}>
          <Link href={l.href} className="text-sm text-mist transition-colors hover:text-white">{l.label}</Link>
        </li>
      ))}
    </ul>
  </div>
);

export function Footer() {
  const c = siteConfig.contact;
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-white/[.07] bg-ink">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[900px] -translate-x-1/2 rounded-full bg-violet/15 blur-[120px]" />
      <div className="container-x relative pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-mist">{siteConfig.positioning}. {siteConfig.tagline}</p>
            <div className="mt-8">
              <h2 className="font-display text-sm font-semibold text-white">Get search insights monthly</h2>
              <p className="mt-1 text-xs text-mist">SEO, GEO and AI search updates. No spam, unsubscribe anytime.</p>
              <NewsletterForm />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            <Col title="Company" links={footerNav.company} />
            <Col title="Services" links={footerNav.services} />
            <Col title="Resources" links={footerNav.resources} />
            <Col title="Legal" links={footerNav.legal} />
          </div>
        </div>

        <div className="mt-16 grid gap-6 border-t border-white/[.07] pt-10 md:grid-cols-3">
          <a href={`mailto:${c.email}`} className="flex items-center gap-3 text-sm text-mist hover:text-white">
            <Mail className="size-4 text-cyan" aria-hidden /> {c.email}
          </a>
          <a href={c.phoneHref} className="flex items-center gap-3 text-sm text-mist hover:text-white">
            <Phone className="size-4 text-cyan" aria-hidden /> {c.phone}
          </a>
          <p className="flex items-center gap-3 text-sm text-mist">
            <MapPin className="size-4 text-cyan" aria-hidden /> {c.address.city}, {c.address.countryName}
          </p>
        </div>

        {/* Oversized wordmark */}
        <p aria-hidden className="pointer-events-none mt-14 select-none text-center font-display text-[18vw] font-bold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,.08)] xl:text-[15rem]">
          ADWORDIX
        </p>

        <div className="mt-8 flex flex-col-reverse items-center justify-between gap-6 border-t border-white/[.07] pt-8 sm:flex-row">
          <p className="text-xs text-white/60">© {year} {siteConfig.legalName}. All rights reserved.</p>
          <ul className="flex items-center gap-2">
            {siteConfig.social.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${siteConfig.name} on ${s.name}`}
                  className="grid size-10 place-items-center rounded-full border border-white/10 text-white/60 transition-all hover:border-cyan/50 hover:text-cyan hover:shadow-[0_0_24px_-4px_rgba(0,213,255,.6)]"
                >
                  <SocialIcon name={s.icon} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
