// GitHub 熱力圖的資料：網站 build 的時候去抓 GitHub 公開的貢獻紀錄（不用登入、不用 token）
// 所以只有網站重新 build（也就是 push）的時候才會更新

export type Day = {
  date: string;         // 'YYYY-MM-DD'
  count: number | null; // 那天的貢獻次數（抓不到就是 null）
  level: number;        // GitHub 自己分的深淺 0~4（次數抓不到時備用）
};
export type Contributions = { days: Day[]; total: number | null };

// 在自己電腦預覽時，10 分鐘內不重抓，避免每次重新整理都去問 GitHub
const CACHE_MS = 10 * 60 * 1000;
const cache = new Map<string, { at: number; data: Contributions | null }>();

export async function getContributions(user: string): Promise<Contributions | null> {
  const hit = cache.get(user);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.data;

  let data: Contributions | null = null;
  try {
    const res = await fetch(`https://github.com/users/${encodeURIComponent(user)}/contributions`, {
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = parse(await res.text());
    if (data.days.length === 0) throw new Error('找不到日期資料（GitHub 可能改了網頁格式）');
  } catch (e) {
    // 抓不到也不要讓整個網站 build 失敗，頁面上會顯示一行說明
    console.warn(`[github] 抓不到 ${user} 的 GitHub 資料：${(e as Error).message}`);
    data = null;
  }
  cache.set(user, { at: Date.now(), data });
  return data;
}

// GitHub 回傳的是一段 HTML：
//   每一天：<td data-date="2026-12-21" id="contribution-day-component-1-52" data-level="4" ...>
//   次數寫在對應的 <tool-tip for="contribution-day-component-1-52">18 contributions on December 21st.</tool-tip>
function parse(html: string): Contributions {
  const tips = new Map<string, string>();
  for (const m of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    tips.set(m[1], m[2].trim());
  }
  const days: Day[] = [];
  for (const m of html.matchAll(/<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g)) {
    const tag = m[0];
    const id = tag.match(/\bid="([^"]+)"/)?.[1];
    const tip = id ? tips.get(id) : undefined;
    let count: number | null = null;
    if (tip !== undefined) {
      if (/^no\b/i.test(tip)) count = 0;
      else {
        const n = Number(tip.match(/^([\d,]+)/)?.[1]?.replace(/,/g, ''));
        if (Number.isFinite(n)) count = n;
      }
    }
    const level = Number(tag.match(/\bdata-level="(\d)"/)?.[1] ?? 0);
    days.push({ date: m[1], count, level });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1];
  return { days, total: total ? Number(total.replace(/,/g, '')) : null };
}
