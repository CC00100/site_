// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // 部署到 Cloudflare Pages 後，把這裡改成你的網址（例如 https://cc.pages.dev）
  // site: 'https://example.pages.dev',
  markdown: {
    shikiConfig: {
      // 低彩度的程式碼配色；想要比較繽紛可改成 'github-dark'
      theme: 'min-dark',
    },
  },
});
