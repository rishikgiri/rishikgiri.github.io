import type { MetadataRoute } from "next";
import { site } from "@/data/profile";
import { navItems } from "@/lib/nav";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return navItems.map((n) => ({
    url: `${site.url}${n.href}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: n.href === "/" ? 1 : 0.7,
  }));
}
