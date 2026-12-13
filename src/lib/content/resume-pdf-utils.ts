import { readFileSync } from "node:fs";

export const resumePdfSource = "public/documents/resume/cv.pdf";
export const resumePdfHref = "/documents/resume/cv.pdf";

export function hasPdfSignature(filePath: string): boolean {
  try {
    return readFileSync(filePath).subarray(0, 5).toString("ascii") === "%PDF-";
  } catch {
    return false;
  }
}
