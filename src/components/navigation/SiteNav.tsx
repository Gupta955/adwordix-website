import { mainNav, siteConfig } from "@/config/site";
import { services } from "@/content/services";
import { industryPages } from "@/content/industries";
import { Navbar, type NavLink } from "./Navbar";

/** Server wrapper: builds dropdowns from centralized content, then renders the client navbar. */
export function SiteNav() {
  const items: NavLink[] = mainNav.map((item) => {
    if (item.label === "Services") {
      return {
        ...item,
        wide: true,
        children: services.map((s) => ({ label: s.shortName === "SEO" ? "Advanced SEO" : s.shortName, href: `/${s.slug}/`, description: s.summary, icon: s.icon })),
      };
    }
    if (item.label === "Industries") {
      return {
        ...item,
        wide: true,
        children: [
          ...industryPages.map((i) => ({ label: i.name, href: `/industries/${i.slug}/`, description: i.summary, icon: i.icon })),
          { label: "All Industries", href: "/industries/", description: "See every sector we serve", icon: "layers" as const },
        ],
      };
    }
    return item;
  });
  return <Navbar items={items} cta={{ label: siteConfig.audit.cta, href: siteConfig.audit.href }} />;
}
