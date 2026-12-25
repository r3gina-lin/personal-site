import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const writing = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/writing" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    format: z.enum(["essay", "note", "sketch"]),
    maturity: z.enum(["seedling", "budding", "evergreen"]),
    words: z.number().int().positive(),
    placeholder: z.boolean().default(true),
  }),
});

export const collections = { writing };
