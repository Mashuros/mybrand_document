import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { filterPublishedContent } from "../src/lib/content/loader.ts";
import { loadValidatedContentDirectory } from "../src/lib/content/validator.ts";

const content = filterPublishedContent(loadValidatedContentDirectory());
const output = resolve("src/lib/content/generated-content.json");
// Pages import a published-only manifest, keeping filesystem reads in build tooling.
writeFileSync(output, `${JSON.stringify(content, null, 2)}\n`);
console.log(`Generated public content manifest with ${content.length} published entr${content.length === 1 ? "y" : "ies"}.`);
