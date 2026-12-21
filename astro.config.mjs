// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // 網站的正式網址（換網域時記得改這裡）
  site: 'https://site.cc00100.workers.dev',
  markdown: {
    shikiConfig: {
      // 低彩度的程式碼配色；想要比較繽紛可改成 'github-dark'
      theme: 'min-dark',
    },
  },
});
