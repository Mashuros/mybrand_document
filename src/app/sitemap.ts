import type { MetadataRoute } from "next";
import { getPublishedContentPaths } from "@/lib/content/loader";
import { createSitemapEntries } from "@/lib/seo/sitemap-entries";

export default function sitemap(): MetadataRoute.Sitemap {
  return createSitemapEntries(getPublishedContentPaths());
}
