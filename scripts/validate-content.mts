import { formatContentIssues, validateContentDirectory } from "../src/lib/content/validator.ts";

const issues = validateContentDirectory();
if (issues.length > 0) {
  console.error(`Content validation failed (${issues.length} issue${issues.length === 1 ? "" : "s"}):\n${formatContentIssues(issues)}`);
  process.exitCode = 1;
} else {
  console.log("Content validation passed.");
}
