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
    // 標籤。用 / 分大分類和小分類，例如 [music/theory, misc]。多打的空格、全形的 ／ 會自動修正
    tags: z
      .array(z.string().transform((t) => t.split(/[/／]/).map((s) => s.trim()).filter(Boolean).join('/')))
      .transform((tags) => tags.filter(Boolean))
      .default([]),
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
