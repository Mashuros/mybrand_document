import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, it } from "node:test";
import { projectSchema } from "../../schemas/content/project.ts";
import { thoughtSchema } from "../../schemas/content/thought.ts";
import { journeySchema } from "../../schemas/content/journey.ts";
import { lifeSchema } from "../../schemas/content/life.ts";
import { filterPublishedContent } from "./loader.ts";
import { loadValidatedContentDirectory, validateContentDirectory } from "./validator.ts";

const temporaryRoots: string[] = [];

function makeFixture() {
  const root = mkdtempSync(join(tmpdir(), "duy-anh-content-"));
  temporaryRoots.push(root);
  const contentRoot = join(root, "content");
  const publicRoot = join(root, "public");
  for (const collection of ["projects", "thoughts", "journey", "life"]) {
    mkdirSync(join(contentRoot, collection), { recursive: true });
  }
  mkdirSync(join(publicRoot, "images"), { recursive: true });
  return { contentRoot, publicRoot };
}

function writeEntry(contentRoot: string, collection: string, filename: string, frontmatter: Record<string, unknown>, body = "A test body.") {
  const yaml = Object.entries(frontmatter).map(([key, value]) => {
    if (Array.isArray(value) || (typeof value === "object" && value !== null)) {
      return `${key}: ${JSON.stringify(value)}`;
    }
    if (["date", "updatedAt", "startDate", "endDate"].includes(key) && typeof value === "string") {
      return `${key}: ${value}`;
    }
    return `${key}: ${typeof value === "string" ? JSON.stringify(value) : value}`;
  }).join("\n");
  const filePath = join(contentRoot, collection, filename);
  writeFileSync(filePath, `---\n${yaml}\n---\n\n${body}\n`);
}

const project = (overrides: Record<string, unknown> = {}) => ({
  title: "Schema fixture",
  slug: "schema-fixture",
  date: "2026-01-12",
  description: "A schema test fixture, not published website content.",
  published: true,
  status: "planning",
  primaryCategory: "data-analytics",
  categories: ["data-analytics"],
  ...overrides,
});

const thought = (overrides: Record<string, unknown> = {}) => ({
  title: "Metadata fixture",
  slug: "metadata-fixture",
  date: "2026-01-13",
  description: "A schema test fixture, not published website content.",
  published: true,
  format: "learning-note",
  ...overrides,
});

const journey = (overrides: Record<string, unknown> = {}) => ({
  title: "Journey fixture",
  slug: "journey-fixture",
  date: "2026-01-14",
  description: "A schema test fixture, not published website content.",
  published: true,
  type: "milestone",
  ...overrides,
});

const life = (overrides: Record<string, unknown> = {}) => ({
  title: "Life fixture",
  slug: "life-fixture",
  date: "2026-01-15",
  description: "A schema test fixture, not published website content.",
  published: true,
  type: "interest",
  ...overrides,
});

afterEach(() => {
  for (const root of temporaryRoots.splice(0)) rmSync(root, { recursive: true, force: true });
});

describe("content metadata schemas", () => {
  it("accepts valid project and thought metadata", () => {
    assert.equal(projectSchema.safeParse(project()).success, true);
    assert.equal(thoughtSchema.safeParse(thought()).success, true);
    assert.equal(journeySchema.safeParse(journey()).success, true);
    assert.equal(lifeSchema.safeParse(life()).success, true);
  });

  it("requires the primary category to be an assigned project category", () => {
    const result = projectSchema.safeParse(project({ categories: ["research"] }));
    assert.equal(result.success, false);
    if (!result.success) assert.ok(result.error.issues.some((item) => item.path.join(".") === "primaryCategory"));
  });

  it("rejects unsupported statuses, malformed dates, and unknown metadata", () => {
    assert.equal(projectSchema.safeParse(project({ status: "excellent" })).success, false);
    assert.equal(thoughtSchema.safeParse(thought({ date: "2026-02-30" })).success, false);
    assert.equal(thoughtSchema.safeParse(thought({ privateNote: "not a schema field" })).success, false);
  });

  it("requires every category highlight to describe an assigned category", () => {
    const result = projectSchema.safeParse(project({
      categoryHighlights: [{ category: "research", contribution: "Fixture contribution." }],
    }));
    assert.equal(result.success, false);
    if (!result.success) assert.ok(result.error.issues.some((item) => item.path.join(".").includes("categoryHighlights")));
  });
});

describe("content collection validation and publication", () => {
  it("reports duplicate slugs, broken project references, and missing images with file and field", () => {
    const fixture = makeFixture();
    const duplicateSlug = `duplicate-${randomUUID()}`;
    const invalidThoughtSlug = `invalid-note-${randomUUID()}`;
    writeEntry(fixture.contentRoot, "projects", `${duplicateSlug}.md`, project({ slug: duplicateSlug }));
    writeEntry(fixture.contentRoot, "projects", `${duplicateSlug}.mdx`, project({ title: "Duplicate fixture", slug: duplicateSlug }));
    writeEntry(fixture.contentRoot, "thoughts", `${invalidThoughtSlug}.md`, thought({
      slug: invalidThoughtSlug,
      relatedProjects: ["missing-project"],
      coverImage: { src: "/images/missing.png", alt: "Fixture image" },
    }));
    const invalidUrlSlug = `invalid-image-url-${randomUUID()}`;
    writeEntry(fixture.contentRoot, "life", `${invalidUrlSlug}.md`, {
      title: "Image URL fixture",
      slug: invalidUrlSlug,
      date: "2026-01-16",
      description: "A schema test fixture, not published website content.",
      published: true,
      type: "gallery",
      images: [{ src: "https://", alt: "Fixture image" }],
    });

    const issues = validateContentDirectory(fixture);
    assert.ok(issues.some((item) => item.file === `projects/${duplicateSlug}.mdx` && item.field === "slug" && item.message.includes("Duplicate slug")));
    assert.ok(issues.some((item) => item.file === `thoughts/${invalidThoughtSlug}.md` && item.field === "relatedProjects.0"));
    assert.ok(issues.some((item) => item.file === `thoughts/${invalidThoughtSlug}.md` && item.field === "images"));
    assert.ok(issues.some((item) => item.file === `life/${invalidUrlSlug}.md` && item.field === "images" && item.message.includes("invalid")));
  });

  it("keeps unpublished entries out of public collections, project links, and routes", () => {
    const fixture = makeFixture();
    const publishedSlug = `published-${randomUUID()}`;
    const draftSlug = `draft-${randomUUID()}`;
    const publicThoughtSlug = `public-note-${randomUUID()}`;
    const privateThoughtSlug = `private-note-${randomUUID()}`;
    writeEntry(fixture.contentRoot, "projects", `${publishedSlug}.md`, project({ slug: publishedSlug }));
    writeEntry(fixture.contentRoot, "projects", `${draftSlug}.md`, project({
      title: "Draft fixture",
      slug: draftSlug,
      published: false,
    }));
    writeEntry(fixture.contentRoot, "thoughts", `${publicThoughtSlug}.md`, thought({
      slug: publicThoughtSlug,
      relatedProjects: [publishedSlug, draftSlug],
    }));
    writeEntry(fixture.contentRoot, "thoughts", `${privateThoughtSlug}.md`, thought({
      title: "Draft note fixture",
      slug: privateThoughtSlug,
      published: false,
    }));

    const publicEntries = filterPublishedContent(loadValidatedContentDirectory(fixture));
    assert.deepEqual(
      publicEntries.filter((entry) => entry.collection === "projects").map((entry) => entry.metadata.slug),
      [publishedSlug],
    );
    const thoughts = publicEntries.filter((entry) => entry.collection === "thoughts");
    assert.deepEqual(thoughts.map((entry) => entry.metadata.slug), [publicThoughtSlug]);
    assert.ok("relatedProjects" in thoughts[0].metadata);
    if ("relatedProjects" in thoughts[0].metadata) {
      assert.deepEqual(thoughts[0].metadata.relatedProjects, [publishedSlug]);
    }
    assert.ok(!publicEntries.some((entry) => [draftSlug, privateThoughtSlug].includes(entry.metadata.slug)));
  });
});
