import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 文章放在 src/content/blog/ 底下，每篇一個 .md 檔
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// 近況放在 src/content/events/ 底下，每件事一個 .md 檔，內容寫一兩句就好
const events = defineCollection({
  loader: glob({ base: './src/content/events', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    date: z.coerce.date(),
    title: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, events };
