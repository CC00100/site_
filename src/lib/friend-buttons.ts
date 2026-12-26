// 友站按鈕圖：把 src/data/friends.ts 裡 button 的各種寫法整理成網站能用的圖片網址，
// 並在 build（或本機預覽）時檢查圖片是不是真的存在。
//
// 下面這些寫法都可以（圖片放在 public/friends/abc.gif）：
//   '/friends/abc.gif'   'friends/abc.gif'   'public/friends/abc.gif'   'abc.gif'
//   'C:\Users\...\my-site\public\friends\abc.gif'（從檔案總管複製的完整路徑）
// 也會自動處理：
//   - 大小寫不同（Abc.GIF）。Windows 不分大小寫，但 Cloudflare 會分，上線後就壞了
//   - 副檔名寫錯或沒寫（Windows 預設隱藏副檔名，常常其實是 .png 卻寫成 .gif）
//   - 圖片放在 public/ 裡的別的資料夾
//   - 放的是頭貼（正方形）而不是 88x31 按鈕：見最下面的 buttonShape
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { imageMetadata } from 'astro/assets/utils';

const ROOT = process.cwd();
const PUBLIC_DIR = join(ROOT, 'public');
// 找圖片時跳過的資料夾
const SKIP = new Set(['node_modules', 'dist', '.git', '.astro', '.wrangler', '.vscode']);
const IMAGE_EXT = /(\.(gif|png|jpe?g|webp|avif|svg|bmp|ico))+$/i;

// src：網頁上用的圖片網址；file：自己的圖片在硬碟上的位置（別人網站上的圖沒有）
export type ButtonResult =
  | { src: string; file?: string; problem?: undefined }
  | { src?: undefined; file?: undefined; problem: string };

const toPosix = (p: string) => p.split(sep).join('/');
// 檔名的每一段都編碼，中文或空白檔名也能用
const toUrl = (rel: string) => '/' + rel.split('/').map(encodeURIComponent).join('/');
// 'Abc.GIF' 和 'abc.png.gif' 都變成 'abc'，用來比對副檔名寫錯的情況
const stem = (name: string) => name.toLowerCase().replace(IMAGE_EXT, '');

// 照寫的路徑一層一層找（大小寫不同也算），回傳硬碟上真正的路徑
function findPath(rel: string): string | null {
  let dir = PUBLIC_DIR;
  const real: string[] = [];
  for (const part of rel.split('/').filter(Boolean)) {
    let entries: string[];
    try {
      entries = readdirSync(dir);
    } catch {
      return null;
    }
    const hit = entries.includes(part) ? part : entries.find((e) => e.toLowerCase() === part.toLowerCase());
    if (!hit) return null;
    real.push(hit);
    dir = join(dir, hit);
  }
  try {
    return statSync(dir).isFile() ? real.join('/') : null;
  } catch {
    return null;
  }
}

// 在資料夾（含子資料夾）裡找名字一樣的圖片；檔名完全一樣的排前面，只有副檔名不同的排後面
function findByName(base: string, wanted: string, skipPublic = false): string[] {
  const exact: string[] = [];
  const similar: string[] = [];
  const walk = (dir: string) => {
    let entries;
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      const p = join(dir, e.name);
      if (e.isDirectory()) {
        if (!SKIP.has(e.name) && !(skipPublic && p === PUBLIC_DIR)) walk(p);
      } else if (e.name.toLowerCase() === wanted.toLowerCase()) {
        exact.push(p);
      } else if (IMAGE_EXT.test(e.name) && stem(e.name) === stem(wanted)) {
        similar.push(p);
      }
    }
  };
  walk(base);
  return [...exact, ...similar];
}

export function resolveButton(raw: string): ButtonResult {
  const s = raw.trim().replace(/\\/g, '/');

  // 別人網站上的圖片：直接用（GitHub 檔案頁的網址會換成圖片本身的網址）
  if (/^https?:\/\//i.test(s) || s.startsWith('//')) {
    const url = s.startsWith('//') ? 'https:' + s : s;
    const gh = url.match(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/(.+)$/i);
    return { src: gh ? `https://raw.githubusercontent.com/${gh[1]}/${gh[2]}/${gh[3]}` : url };
  }

  // 自己的圖片：去掉 public/ 前面的部分，剩下的就是網址
  let rel = s;
  const i = rel.toLowerCase().lastIndexOf('/public/');
  if (i >= 0) rel = rel.slice(i + '/public/'.length);
  rel = rel.replace(/^\.?\/+/, '').replace(/^public\//i, '');

  const found = findPath(rel);
  if (found) return { src: toUrl(found), file: join(PUBLIC_DIR, found) };

  const name = rel.split('/').pop() || rel;
  const inPublic = findByName(PUBLIC_DIR, name);
  if (inPublic.length > 0) return { src: toUrl(toPosix(relative(PUBLIC_DIR, inPublic[0]))), file: inPublic[0] };

  const elsewhere = findByName(ROOT, name, true);
  if (elsewhere.length > 0) {
    return {
      problem: `圖片在 ${toPosix(relative(ROOT, elsewhere[0]))}，但只有 public/ 裡的檔案會出現在網站上，請把它移到 public/friends/`,
    };
  }
  return {
    problem: `找不到圖片「${raw}」，請確認圖片有放進 public/friends/（不是電腦的下載資料夾）`,
  };
}

// 圖片是扁長的 88x31 按鈕，還是頭貼？
// 頭貼塞進 88x31 會被壓扁，所以 build 的時候先量圖片大小：
// 寬不到高的 2 倍（88x31 是 2.8 倍）就當成頭貼，做成「左邊頭貼、右邊名字」的按鈕。
// 量不到的話（例如網路剛好不順）會再試一次，還是不行就先當成頭貼，下次 build 會再量。
// 當成頭貼比較保險：頭貼被拉成長條會變形，長條按鈕只是被裁掉兩邊。
export type Shape = 'button' | 'avatar';
const shapes = new Map<string, Promise<Shape>>(); // 同一張圖只量一次

export function buttonShape(img: { src: string; file?: string }): Promise<Shape> {
  const key = img.file ?? img.src;
  let shape = shapes.get(key);
  if (!shape) {
    shape = measure(img)
      .catch(() => measure(img))
      .then(
        ({ width, height }): Shape => (width < height * 2 ? 'avatar' : 'button'),
        (err): Shape => {
          console.warn(`[friends] 量不到圖片大小，先當成頭貼：${img.src}（${err?.message ?? err}）`);
          shapes.delete(key);
          return 'avatar';
        },
      );
    shapes.set(key, shape);
  }
  return shape;
}

async function measure(img: { src: string; file?: string }) {
  if (img.file) return imageMetadata(readFileSync(img.file), img.file);
  const res = await fetch(img.src, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return imageMetadata(new Uint8Array(await res.arrayBuffer()), img.src);
}
