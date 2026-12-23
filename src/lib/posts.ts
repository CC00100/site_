import { getCollection, type CollectionEntry } from 'astro:content';

// 所有公開文章（不含 draft），新的在前面
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// 標籤可以用 / 分大分類和小分類，例如 'music/theory'

// 上一層：'music/theory' → 'music'，'music' → ''
export const parentTag = (tag: string) => tag.split('/').slice(0, -1).join('/');

export const tagUrl = (tag: string) => `/blog/tags/${tag.split('/').map(encodeURIComponent).join('/')}/`;

// 一篇文章屬於哪些標籤，包含上面每一層：只寫 'music/theory' 也算在 'music' 裡
export const tagsOf = (post: CollectionEntry<'blog'>) =>
  new Set(post.data.tags.flatMap((t) => t.split('/').map((_, i, parts) => parts.slice(0, i + 1).join('/'))));

// 每個標籤有幾篇文章。依篇數多到少排序，小分類緊跟在自己的大分類後面
export function countTags(posts: CollectionEntry<'blog'>[]) {
  const counts: Record<string, number> = {};
  for (const p of posts) for (const t of tagsOf(p)) counts[t] = (counts[t] ?? 0) + 1;
  const under = (parent: string): string[] =>
    Object.keys(counts)
      .filter((t) => parentTag(t) === parent)
      .sort((a, b) => counts[b] - counts[a] || a.localeCompare(b))
      .flatMap((t) => [t, ...under(t)]);
  return { counts, sorted: under('') };
}

export const fmtDate = (d: Date) => d.toISOString().slice(0, 10);
