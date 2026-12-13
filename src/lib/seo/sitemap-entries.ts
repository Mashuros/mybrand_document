import type { ContentCollection } from "../../schemas/content/index.ts";
import { SITE_URL } from "./site.ts";

export type PublishedPath = {
  collection: ContentCollection;
  slug: string;
  date: string;
};

const publicStaticPaths = [
  "/",
  "/about",
  "/projects",
  "/thoughts",
  "/journey",
  "/life",
  "/resume",
  "/contact",
] as const;

export function createSitemapEntries(publishedPaths: PublishedPath[]) {
  const staticEntries = publicStaticPaths.map((path) => ({
    url: new URL(path, SITE_URL).toString(),
  }));
  const detailEntries = publishedPaths.flatMap(({ collection, slug, date }) => {
    if (collection !== "projects" && collection !== "thoughts") return [];
    return [{
      url: new URL("/" + collection + "/" + encodeURIComponent(slug), SITE_URL).toString(),
      lastModified: new Date(date + "T00:00:00Z"),
    }];
  });
  return [...staticEntries, ...detailEntries];
}
