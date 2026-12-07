"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { NavItem } from "@/config/site";
import type { IconName } from "@/types/content";
import { cn } from "@/utils/cn";

type SubLink = Omit<NavItem, "children"> & { icon?: IconName };
export type NavLink = Omit<NavItem, "children"> & { icon?: IconName; children?: SubLink[]; wide?: boolean };

const ease = [0.16, 1, 0.3, 1] as const;

export function Navbar({ items, cta }: { items: NavLink[]; cta: { label: string; href: string } }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState<string | null>(null);
  const closeTimer = useRef<number>(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation
  useEffect(() => { setOpenMenu(null); setMobileOpen(false); setMobileSub(null); }, [pathname]);

  // Lock scroll when the drawer is open
  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    if (mobileOpen) window.__lenis?.stop(); else window.__lenis?.start();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMobileOpen(false); setOpenMenu(null); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const isActive = (item: NavLink) =>
    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href) || !!item.children?.some((c) => pathname.startsWith(c.href));

  const enter = (label: string) => { window.clearTimeout(closeTimer.current); setOpenMenu(label); };
  const leave = () => { closeTimer.current = window.setTimeout(() => setOpenMenu(null), 140); };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-violet focus:px-4 focus:py-2">Skip to content</a>
      <div className={cn("transition-[padding] duration-500", scrolled ? "pt-3" : "pt-5")}>
        <nav
          aria-label="Main"
          className={cn(
            "container-x flex items-center justify-between gap-6 rounded-2xl transition-all duration-500",
            scrolled ? "h-16 max-w-[1240px] glass !bg-ink/80 shadow-[0_20px_60px_-20px_rgba(0,0,0,.7)]" : "h-[72px] border border-transparent",
          )}
        >
          <Logo />

          <ul className="hidden xl:flex items-center gap-0.5" onMouseLeave={leave}>
            {items.map((item) => {
              const active = isActive(item);
              const hasMenu = !!item.children?.length;
              return (
                <li key={item.label} className="relative" onMouseEnter={() => (hasMenu ? enter(item.label) : setOpenMenu(null))}>
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      className={cn("relative whitespace-nowrap py-2 text-[13px] font-medium transition-colors 2xl:text-[13.5px]", hasMenu ? "pl-2.5 pr-0.5 2xl:pl-3" : "px-2.5 2xl:px-3", active ? "text-white" : "text-white/65 hover:text-white")}
                      aria-current={pathname === item.href ? "page" : undefined}
                      onFocus={() => hasMenu && enter(item.label)}
                    >
                      {item.label}
                      {active && (
                        <motion.span layoutId="nav-indicator" className="absolute left-2.5 right-1 -bottom-0.5 h-px bg-gradient-to-r from-violet to-cyan" transition={{ duration: 0.5, ease }} />
                      )}
                    </Link>
                    {hasMenu && (
                      <button
                        type="button"
                        aria-label={`${item.label} menu`}
                        aria-expanded={openMenu === item.label}
                        onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                        className="mr-1 grid size-6 place-items-center rounded-md text-white/60 hover:text-white"
                      >
                        <ChevronDown className={cn("size-3.5 transition-transform duration-300", openMenu === item.label && "rotate-180")} aria-hidden />
                      </button>
                    )}
                  </div>
                  <AnimatePresence>
                    {hasMenu && openMenu === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.35, ease }}
                        className={cn("absolute top-full pt-4", item.wide ? "left-1/2 -translate-x-1/2" : "left-0")}
                        onMouseEnter={() => enter(item.label)}
                      >
                        <div className={cn("rounded-2xl border border-white/10 bg-ink-2/95 p-3 shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)] backdrop-blur-xl", item.wide ? "grid w-[760px] grid-cols-3 gap-1" : "w-72")}>
                          {item.children!.map((c) => (
                            <Link key={c.href + c.label} href={c.href} className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-white/[.05]">
                              {c.icon && (
                                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[.03] text-lilac transition-colors group-hover:text-cyan group-hover:border-cyan/40">
                                  <Icon name={c.icon} className="size-4" />
                                </span>
                              )}
                              <span>
                                <span className="block text-sm font-medium text-white">{c.label}</span>
                                {c.description && <span className="mt-0.5 block text-xs leading-snug text-mist line-clamp-2">{c.description}</span>}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <span className="hidden sm:block"><Button href={cta.href} className="!h-10 !px-5 !text-[13px]">{cta.label}</Button></span>
            <button
              type="button"
              className="xl:hidden grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[.04]"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-drawer"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="xl:hidden fixed inset-0 top-0 -z-10 bg-ink/97 backdrop-blur-2xl"
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.45, ease }}
              className="container-x h-full overflow-y-auto pt-28 pb-10"
              data-lenis-prevent
            >
              <ul className="divide-y divide-white/[.07]">
                {items.map((item, i) => (
                  <motion.li key={item.label} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i + 0.1, duration: 0.5, ease }}>
                    <div className="flex items-center justify-between">
                      <Link href={item.href} className="block py-4 font-display text-2xl font-semibold text-white">{item.label}</Link>
                      {item.children && (
                        <button
                          type="button"
                          aria-label={`Show ${item.label} links`}
                          aria-expanded={mobileSub === item.label}
                          onClick={() => setMobileSub(mobileSub === item.label ? null : item.label)}
                          className="grid size-10 place-items-center rounded-full border border-white/10"
                        >
                          <ChevronDown className={cn("size-4 transition-transform", mobileSub === item.label && "rotate-180")} aria-hidden />
                        </button>
                      )}
                    </div>
                    <AnimatePresence initial={false}>
                      {item.children && mobileSub === item.label && (
                        <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.4, ease }} className="overflow-hidden">
                          <ul className="grid gap-1 pb-4 sm:grid-cols-2">
                            {item.children.map((c) => (
                              <li key={c.href + c.label}>
                                <Link href={c.href} className="block rounded-lg px-3 py-2.5 text-mist hover:bg-white/5 hover:text-white">{c.label}</Link>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8">
                <Button href={cta.href} size="lg" className="w-full">{cta.label}</Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
