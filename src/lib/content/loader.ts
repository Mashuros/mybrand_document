import generatedDocuments from "./generated-content.json" with { type: "json" };
import type { CollectionMetadata, ContentCollection } from "../../schemas/content/index.ts";
import type { ContentDocument, ParsedContentDocument } from "./validator.ts";

const publicDocuments = filterPublishedContent(generatedDocuments as unknown as ParsedContentDocument[]);

export function filterPublishedContent(documents: ParsedContentDocument[]): ParsedContentDocument[] {
  const published = documents.filter((document) => document.metadata.published);
  const publishedProjects = new Set(
    published.filter((document) => document.collection === "projects").map((document) => document.metadata.slug),
  );

  return published.map((document) => {
    const metadata = { ...document.metadata };
    if ("relatedProjects" in metadata && metadata.relatedProjects) {
      metadata.relatedProjects = metadata.relatedProjects.filter((slug) => publishedProjects.has(slug));
    }
    return { ...document, metadata };
  }) as ParsedContentDocument[];
}

export function getContent<C extends ContentCollection>(collection: C): ContentDocument<C>[] {
  return publicDocuments
    .filter((document) => document.collection === collection)
    .map(({ metadata, body, filePath }) => ({
      metadata: metadata as CollectionMetadata<C>,
      body,
      filePath,
    }));
}

export function getPublishedBySlug<C extends ContentCollection>(
  collection: C,
  slug: string,
): ContentDocument<C> | undefined {
  return getContent(collection).find((document) => document.metadata.slug === slug);
}

export function getPublishedContentPaths(): Array<{ collection: ContentCollection; slug: string; date: string }> {
  return publicDocuments.map(({ collection, metadata }) => ({
    collection,
    slug: metadata.slug,
    date: metadata.date,
  }));
}

export const getProjects = () => getContent("projects");
export const getThoughts = () => getContent("thoughts");
export const getJourney = () => getContent("journey");
export const getLife = () => getContent("life");
