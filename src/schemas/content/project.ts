import { z } from "zod";
import { sharedContentSchema, dateSchema } from "./shared.ts";

export const projectCategorySchema = z.enum([
  "data-analytics",
  "technology-ai",
  "business-operations",
  "research",
  "other-experiments",
]);

export const projectStatusSchema = z.enum([
  "planning",
  "in-progress",
  "completed",
  "on-hold",
  "archived",
]);

export const projectSchema = sharedContentSchema.extend({
  status: projectStatusSchema,
  primaryCategory: projectCategorySchema,
  categories: z.array(projectCategorySchema).min(1),
  categoryHighlights: z.array(z.object({
    category: projectCategorySchema,
    contribution: z.string().trim().min(1),
  }).strict()).optional(),
  startDate: dateSchema.optional(),
  endDate: dateSchema.optional(),
  collaborators: z.array(z.string().trim().min(1)).optional(),
  repositoryUrl: z.url().refine((value) => value.startsWith("https://"), {
    error: "Repository URLs must use HTTPS",
  }).optional(),
  demoUrl: z.url().refine((value) => value.startsWith("https://"), {
    error: "Demo URLs must use HTTPS",
  }).optional(),
}).strict().superRefine((project, context) => {
  if (!project.categories.includes(project.primaryCategory)) {
    context.addIssue({ code: "custom", path: ["primaryCategory"], message: "Primary category must also appear in categories" });
  }
  if (new Set(project.categories).size !== project.categories.length) {
    context.addIssue({ code: "custom", path: ["categories"], message: "Categories must be unique" });
  }
  for (const [index, highlight] of (project.categoryHighlights ?? []).entries()) {
    if (!project.categories.includes(highlight.category)) {
      context.addIssue({
        code: "custom",
        path: ["categoryHighlights", index, "category"],
        message: "Highlight category must be included in categories",
      });
    }
  }
  if (project.startDate && project.endDate && project.endDate < project.startDate) {
    context.addIssue({ code: "custom", path: ["endDate"], message: "End date must not precede start date" });
  }
});

export type ProjectCategory = z.infer<typeof projectCategorySchema>;
export type ProjectStatus = z.infer<typeof projectStatusSchema>;
export type Project = z.infer<typeof projectSchema>;
