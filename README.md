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
| Projects 頁 | `src/data/projects.ts` |
| CTF 頁 | `src/data/ctf.ts` |
| 顏色、字體 | `src/styles/global.css` 最上面的變數 |

## 字體授權

全站字體是 IBM VGA 8x16，出自 [The Ultimate Oldschool PC Font Pack](https://int10h.org/oldschool-pc-fonts/)（作者 VileR），採 CC BY-SA 4.0 授權。授權條款放在 `public/fonts/IBM_VGA_8x16-LICENSE.txt`。頁尾的出處標示是授權要求的，換字體前請不要刪掉。
| 共用版面（header / footer） | `src/layouts/Base.astro` |

文章圖片可以放在 `public/` 裡，例如 `public/images/a.png`，Markdown 裡寫 `![](/images/a.png)`。

## 部署到 Cloudflare Pages

1. 把專案推到 GitHub
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git，選這個 repo
3. Framework preset 選 **Astro**（Build command `npm run build`，Output directory `dist`）
4. 之後每次 `git push`，網站就會自動更新
