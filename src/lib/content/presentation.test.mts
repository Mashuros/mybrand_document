import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { filterByAnyCategory, formatDate, formatLabel, formatMonthYear } from "./presentation.ts";

describe("content presentation helpers", () => {
  it("matches projects in any selected category and returns all when none are selected", () => {
    const projects = [
      { slug: "data-only", categories: ["data-analytics"] },
      { slug: "research-tech", categories: ["research", "technology-ai"] },
      { slug: "business-only", categories: ["business-operations"] },
    ];

    assert.deepEqual(filterByAnyCategory(projects, ["research", "business-operations"]).map(({ slug }) => slug), [
      "research-tech",
      "business-only",
    ]);
    assert.deepEqual(filterByAnyCategory(projects, []).map(({ slug }) => slug), [
      "data-only",
      "research-tech",
      "business-only",
    ]);
  });

  it("formats category and date labels in English", () => {
    assert.equal(formatLabel("technology-ai"), "Technology AI");
    assert.equal(formatDate("2026-12-12"), "December 12, 2026");
  });

  it("formats journey milestones at month and year precision", () => {
    assert.equal(formatMonthYear("2024-09-01"), "September 2024");
  });
});
