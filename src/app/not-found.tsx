import type { Metadata } from "next";
import Link from "next/link";
import { CssOrb } from "@/components/3d/CssOrb";
import { Button } from "@/components/ui/Button";
import { services } from "@/content/services";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-32 pb-20">
      <div className="absolute inset-0 bg-grid opacity-50" aria-hidden />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Error 404</p>
          <h1 className="mt-6 font-display text-[length:var(--text-display-lg)] font-bold leading-[0.95] text-white">
            This page fell out of the <span className="text-gradient-accent">index.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-mist">The page you&apos;re looking for doesn&apos;t exist or has moved. Try one of these instead:</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/">Back to home</Button>
            <Button href="/contact-us/" variant="ghost">Contact us</Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-2">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}><Link href={`/${s.slug}/`} className="inline-block rounded-full border border-white/10 px-4 py-2 text-sm text-mist hover:border-cyan/50 hover:text-white">{s.name}</Link></li>
            ))}
          </ul>
        </div>
        <CssOrb size="md" />
      </div>
    </section>
  );
}
