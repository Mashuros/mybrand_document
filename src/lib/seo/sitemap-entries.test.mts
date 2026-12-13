import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createSitemapEntries } from "./sitemap-entries.ts";

describe("public sitemap entries", () => {
  it("uses published detail routes and public collection indexes only", () => {
    const sitemap = createSitemapEntries([
      { collection: "projects", slug: "public-project", date: "2026-12-01" },
      { collection: "thoughts", slug: "public-note", date: "2026-12-02" },
      { collection: "journey", slug: "timeline-entry", date: "2026-12-03" },
      { collection: "life", slug: "gallery-entry", date: "2026-12-04" },
    ]);
    assert.equal(sitemap.length, 10);
    assert.ok(sitemap.some((entry) => entry.url === "https://tranngocduyanh.id.vn/projects/public-project"));
    assert.ok(sitemap.some((entry) => entry.url === "https://tranngocduyanh.id.vn/thoughts/public-note"));
    assert.ok(!sitemap.some((entry) => entry.url.endsWith("/journey/timeline-entry")));
    assert.ok(!sitemap.some((entry) => entry.url.endsWith("/life/gallery-entry")));
    assert.ok(sitemap.every((entry) => entry.url.startsWith("https://tranngocduyanh.id.vn/")));
  });
});
