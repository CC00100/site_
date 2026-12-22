// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // 網站的正式網址（換網域時記得改這裡）
  site: 'https://site.cc00100.workers.dev',
  // 畫面上看得到的站內連結，先在背景載好，點下去就能馬上換頁
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  markdown: {
    shikiConfig: {
      // 低彩度的程式碼配色；想要比較繽紛可改成 'github-dark'
      theme: 'min-dark',
    },
  },
});
