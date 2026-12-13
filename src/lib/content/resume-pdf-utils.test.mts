import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, it } from "node:test";
import { hasPdfSignature } from "./resume-pdf-utils.ts";

const fixtureDirs: string[] = [];

function fixturePath(name: string) {
  const directory = mkdtempSync(join(tmpdir(), "resume-pdf-"));
  fixtureDirs.push(directory);
  mkdirSync(directory, { recursive: true });
  return join(directory, name);
}

afterEach(() => {
  for (const directory of fixtureDirs.splice(0)) rmSync(directory, { recursive: true, force: true });
});

describe("resume PDF availability", () => {
  it("recognizes a PDF signature", () => {
    const file = fixturePath("approved.pdf");
    writeFileSync(file, "%PDF-1.7\ncontent");
    assert.equal(hasPdfSignature(file), true);
  });

  it("rejects missing files and files with another format", () => {
    const file = fixturePath("not-a-pdf.pdf");
    writeFileSync(file, "not a PDF");
    assert.equal(hasPdfSignature(file), false);
    assert.equal(hasPdfSignature(file + ".missing"), false);
  });
});
