import { getCollection } from 'astro:content';

// 所有公開文章（不含 draft），新的在前面
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// 每個標籤有幾篇文章，依篇數多到少排序
export function countTags(posts: Awaited<ReturnType<typeof getPosts>>) {
  const counts: Record<string, number> = {};
  for (const p of posts) for (const t of p.data.tags) counts[t] = (counts[t] ?? 0) + 1;
  const sorted = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b));
  return { counts, sorted };
}

export const fmtDate = (d: Date) => d.toISOString().slice(0, 10);
