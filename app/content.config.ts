import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ base: "./content/posts", pattern: "*.{md,mdx}" }),
  schema: z.object({
    title: z.string().min(1),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    summary: z.string().optional(),
    tags: z.array(z.string().regex(/^[a-z0-9][a-z0-9_-]*$/)).default([]),
    math: z.boolean().default(false),
    toc: z.boolean().default(true),
  }),
});

export const collections = { posts };
