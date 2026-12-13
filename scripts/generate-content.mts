import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { filterPublishedContent } from "../src/lib/content/loader.ts";
import { loadValidatedContentDirectory } from "../src/lib/content/validator.ts";
import { hasPdfSignature, resumePdfHref, resumePdfSource } from "../src/lib/content/resume-pdf-utils.ts";

const content = filterPublishedContent(loadValidatedContentDirectory());
const output = resolve("src/lib/content/generated-content.json");
const resumePdf = resolve(resumePdfSource);
// Pages import a published-only manifest, keeping filesystem reads in build tooling.
writeFileSync(output, `${JSON.stringify(content, null, 2)}\n`);
writeFileSync(
  resolve("src/lib/content/resume-pdf.json"),
  `${JSON.stringify({ available: hasPdfSignature(resumePdf), href: resumePdfHref }, null, 2)}\n`,
);
console.log(`Generated public content manifest with ${content.length} published entr${content.length === 1 ? "y" : "ies"}.`);
