import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  schema: z.object({
    title: z.string(),
    date: z.date(),
    description: z.string().optional(),
    category: z.string().default("未分类"),
  }),
});

const daily = defineCollection({
  schema: z.object({
    date: z.date(),
    title: z.string().optional(),
  }),
});

export const collections = { blog, daily };
