import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { PAGES, pagePath, type Page } from "@/lib/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(PAGES) as Page[]).map((p) => ({
    url: `${SITE.url}${pagePath(p) === "/" ? "" : pagePath(p)}`,
    lastModified: new Date(),
    changeFrequency: p === "carte" ? "weekly" : "monthly",
    priority: p === "accueil" ? 1 : p === "carte" || p === "reservation" ? 0.9 : 0.7,
  }));
}
