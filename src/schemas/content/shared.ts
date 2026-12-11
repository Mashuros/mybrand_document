import { z } from "zod";

export const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
  error: "Use lowercase letters, numbers, and single hyphens",
});

export const dateSchema = z.iso.date();

export const imageSchema = z.object({
  src: z.string().min(1),
  alt: z.string().trim().min(1),
  caption: z.string().optional(),
  credit: z.string().optional(),
}).strict();

export const sharedContentSchema = z.object({
  title: z.string().trim().min(1),
  slug: slugSchema,
  date: dateSchema,
  description: z.string().trim().min(1),
  published: z.boolean(),
  updatedAt: dateSchema.optional(),
  coverImage: imageSchema.optional(),
  tags: z.array(z.string().trim().min(1)).optional(),
  featured: z.boolean().optional(),
}).strict();
