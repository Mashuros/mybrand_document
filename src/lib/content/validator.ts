import matter from "gray-matter";
import { existsSync, readdirSync, readFileSync, realpathSync, statSync } from "node:fs";
import { basename, extname, join, resolve, sep } from "node:path";
import { collectionSchemas, type CollectionMetadata, type ContentCollection, type ContentMetadata } from "../../schemas/content/index.ts";

const collections = Object.keys(collectionSchemas) as ContentCollection[];

export type ContentDocument<C extends ContentCollection = ContentCollection> = {
  metadata: CollectionMetadata<C>;
  body: string;
  filePath: string;
};

export type ContentIssue = { file: string; field: string; message: string };

export type ContentPaths = {
  contentRoot?: string;
  publicRoot?: string;
};

export type ParsedContentDocument = ContentDocument & { collection: ContentCollection };

function issue(file: string, field: string, message: string): ContentIssue {
  return { file, field, message };
}

function collectImageSources(metadata: ContentMetadata): string[] {
  const sources: string[] = [];
  if (metadata.coverImage) sources.push(metadata.coverImage.src);
  if ("images" in metadata && metadata.images) {
    sources.push(...metadata.images.map((image) => image.src));
  }
  return sources;
}

function normalizeFrontmatterDates(data: Record<string, unknown>): Record<string, unknown> {
  const normalized = { ...data };
  for (const field of ["date", "updatedAt", "startDate", "endDate"]) {
    const value = normalized[field];
    if (value instanceof Date && !Number.isNaN(value.valueOf())) {
      normalized[field] = value.toISOString().slice(0, 10);
    }
  }
  return normalized;
}

function validateImageSource(src: string, publicDir: string): string | undefined {
  if (/^https?:\/\//i.test(src)) {
    try {
      const url = new URL(src);
      return url.protocol === "https:" && url.hostname ? undefined : "External image URLs must use HTTPS";
    } catch {
      return "External image URL is invalid";
    }
  }
  if (!src.startsWith("/images/") || src.includes("\\")) {
    return "Local images must use a path under /images/";
  }

  const imagesRoot = resolve(publicDir, "images");
  const imagePath = resolve(publicDir, `.${src}`);
  if (!imagePath.startsWith(`${imagesRoot}${sep}`)) {
    return "Image path must stay inside public/images/";
  }
  if (!existsSync(imagePath)) return `Image file does not exist: ${src}`;
  try {
    const actualRoot = realpathSync(imagesRoot);
    const actualPath = realpathSync(imagePath);
    if (!actualPath.startsWith(`${actualRoot}${sep}`)) return "Image symlink must stay inside public/images/";
    if (!statSync(actualPath).isFile()) return `Image path is not a file: ${src}`;
  } catch {
    return `Image file is not accessible: ${src}`;
  }
  return undefined;
}

function readCollection(
  collection: ContentCollection,
  root: string,
  publicDir: string,
  issues: ContentIssue[],
): ParsedContentDocument[] {
  const directory = join(root, collection);
  if (!existsSync(directory)) return [];

  let files: string[];
  try {
    files = readdirSync(directory)
      .filter((file) => [".md", ".mdx"].includes(extname(file).toLowerCase()))
      .sort();
  } catch (error) {
    issues.push(issue(`${collection}/`, "directory", error instanceof Error ? error.message : "Unable to read collection"));
    return [];
  }

  const documents: ParsedContentDocument[] = [];
  for (const file of files) {
    const relativePath = `${collection}/${file}`;
    let parsed: matter.GrayMatterFile<string>;
    try {
      parsed = matter(readFileSync(join(directory, file), "utf8"));
    } catch (error) {
      issues.push(issue(relativePath, "frontmatter", error instanceof Error ? error.message : "Unable to parse frontmatter"));
      continue;
    }

    const schema = collectionSchemas[collection];
    const result = schema.safeParse(normalizeFrontmatterDates(parsed.data));
    if (!result.success) {
      for (const validationIssue of result.error.issues) {
        issues.push(issue(relativePath, validationIssue.path.join(".") || "frontmatter", validationIssue.message));
      }
      continue;
    }

    const fileSlug = basename(file, extname(file));
    if (result.data.slug !== fileSlug) {
      issues.push(issue(relativePath, "slug", `Must match the filename slug "${fileSlug}"`));
    }

    for (const src of collectImageSources(result.data)) {
      const imageError = validateImageSource(src, publicDir);
      if (imageError) issues.push(issue(relativePath, "images", imageError));
    }

    documents.push({
      collection,
      metadata: result.data,
      body: parsed.content.trim(),
      filePath: relativePath,
    });
  }

  const seen = new Set<string>();
  for (const document of documents) {
    if (seen.has(document.metadata.slug)) {
      issues.push(issue(document.filePath, "slug", `Duplicate slug "${document.metadata.slug}" in ${collection}`));
    }
    seen.add(document.metadata.slug);
  }

  return documents;
}

export function validateContentDirectory(options: ContentPaths = {}): ContentIssue[] {
  const root = resolve(options.contentRoot ?? "content");
  const publicDir = resolve(options.publicRoot ?? "public");
  const issues: ContentIssue[] = [];
  const documents = collections.flatMap((collection) => readCollection(collection, root, publicDir, issues));
  const projectSlugs = new Set(
    documents.filter((document) => document.collection === "projects").map((document) => document.metadata.slug),
  );

  for (const document of documents) {
    if (!("relatedProjects" in document.metadata) || !document.metadata.relatedProjects) continue;
    for (const [index, slug] of document.metadata.relatedProjects.entries()) {
      if (!projectSlugs.has(slug)) {
        issues.push(issue(document.filePath, `relatedProjects.${index}`, `Project "${slug}" does not exist`));
      }
    }
  }

  return issues;
}

export function loadValidatedContentDirectory(options: ContentPaths = {}): ParsedContentDocument[] {
  const root = resolve(options.contentRoot ?? "content");
  const publicDir = resolve(options.publicRoot ?? "public");
  const issues = validateContentDirectory(options);
  if (issues.length > 0) {
    throw new Error(issues.map(({ file, field, message }) => `${file}: ${field}: ${message}`).join("\n"));
  }
  return collections.flatMap((collection) => readCollection(collection, root, publicDir, []));
}

export function formatContentIssues(issues: ContentIssue[]): string {
  return issues.map(({ file, field, message }) => `${file}: ${field}: ${message}`).join("\n");
}
