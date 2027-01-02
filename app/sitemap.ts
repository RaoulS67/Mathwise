import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  return [
    { url: `${SITE_URL}/`, lastModified: "2026-09-03" },
    { url: `${SITE_URL}/pricing`, lastModified: "2026-09-03" },
    { url: `${SITE_URL}/enrol`, lastModified: "2026-09-03" },
    { url: `${SITE_URL}/privacy`, lastModified: "2026-09-03" },
  ];
}
