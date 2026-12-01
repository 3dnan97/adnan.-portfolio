import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * Case studies live in src/content/work/<locale>/<project-id>.md
 * The file name must match a project `id` in src/data/portfolio.ts — the
 * homepage then links "Read case study" automatically for that locale.
 * Files starting with "_" are ignored (use them for drafts).
 */
const work = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/work" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      role: z.string(),
      timeframe: z.string(),
      stack: z.array(z.string()),
      liveUrl: z.url().optional(),
      confidential: z.boolean().default(false),
      cover: image().optional(),
      gallery: z.array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() })).default([]),
      metrics: z
        .array(z.object({ label: z.string(), before: z.string(), after: z.string() }))
        .default([]),
      /** Lower comes first in "next project" order. */
      order: z.number().default(100),
    }),
});

export const collections = { work };
