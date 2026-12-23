# CC 的個人網站

用 [Astro](https://astro.build) 做的靜態網站，部署在 Cloudflare Pages。

## 常用指令

| 指令 | 作用 |
| --- | --- |
| `npm install` | 安裝套件（第一次 clone 下來時跑） |
| `npm run dev` | 本機預覽，打開 http://localhost:4321 ，改檔案會自動重新整理 |
| `npm run build` | 打包成靜態網站，輸出在 `dist/` |

## 要改內容時改哪裡

| 想改的東西 | 檔案 |
| --- | --- |
| 名字、自我介紹、連結、導覽列 | `src/site.config.ts` |
| 寫文章 / writeup | 在 `src/content/blog/` 新增 `.md` 檔（參考 `hello-world.md`） |
| Events（近況） | 在 `src/content/events/` 新增 `.md` 檔（參考裡面的範例） |
| 首頁 Timeline | `src/data/timeline.ts` |
| Friends（友站 88x31 按鈕） | `src/data/friends.ts`，按鈕圖放 `public/friends/` |
| 自己的 88x31 按鈕 | `public/88x31.svg` |
| Missions（長期在做的事） | `src/data/missions.ts`，完成了就加上 `done: '完成日期'` |
| GitHub 熱力圖（`/github/`） | 帳號在 `src/site.config.ts` 的 `github`；深淺標準在 `src/pages/github.astro` 最上面。每次 push 時自動更新 |
| 分享網址時的預覽圖 | `public/og.png`（1200x630） |
| 顏色、字體 | `src/styles/global.css` 最上面的變數 |

## 文章標籤（hashtag）

寫在文章最上面的 `tags`，例如 `tags: [music/theory]`。

- 用 `/` 分大分類和小分類。只要寫 `music/theory`，點 `#music` 或 `#music/theory` 都找得到這篇
- 可以寫好幾個，用半形逗號隔開：`tags: [music/practice, misc]`
- 想加新的標籤，直接寫在文章裡就好。有文章用到的標籤才會出現在網站上

| 標籤 | 用在 |
| --- | --- |
| `music/theory` | 樂理（調式、和弦等） |
| `music/practice` | 自己的練習、練琴紀錄 |
| `music/listening` | 聽歌心得、推薦 |
| `music/composing` | 寫歌、編曲 |
| `misc` | 其他 |

## 字體授權

全站字體是 IBM VGA 8x16，出自 [The Ultimate Oldschool PC Font Pack](https://int10h.org/oldschool-pc-fonts/)（作者 VileR），採 CC BY-SA 4.0 授權。授權條款放在 `public/fonts/IBM_VGA_8x16-LICENSE.txt`。授權要求公開標示出處：目前標示在 `/credits/` 頁（`src/pages/credits.astro`），頁尾有連結過去。還在用這套字體時請不要刪掉。
| 共用版面（header / footer） | `src/layouts/Base.astro` |

文章圖片可以放在 `public/` 裡，例如 `public/images/a.png`，Markdown 裡寫 `![](/images/a.png)`。

## 部署（Cloudflare Workers）

- 每次 `git push` 到 GitHub 的 main，Cloudflare 會自動 build 並更新網站（後台：Workers & Pages → site）
- 網址：https://cc00100.org（www.cc00100.org 和舊網址 https://site.cc00100.workers.dev 也打得開）
- 部署設定在 `wrangler.jsonc`：Worker 名稱、網域都寫在這裡
- 換網域時，`wrangler.jsonc` 的 `routes` 和 `astro.config.mjs` 的 `site` 要一起改
