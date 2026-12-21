// Missions：長期在做的事。新增一項就在陣列裡多加一個 { ... }
//   name：名稱
//   description：說明（可省略）
//   done：完成了就改成完成日期，例如 '2026-12-21'，或直接寫 true。沒完成就不要寫
//   href：相關連結（可省略）
// 排序：進行中的在上面，已完成的在下面（照完成日期，新的在上面）
export type Mission = {
  name: string;
  description?: string;
  done?: string | boolean;
  href?: string;
};

export const missions: Mission[] = [
  {
    name: '拯救樂理',
    description: '先把調式學完ㄅ',
  },
  {
    name: '架一個網站',
    description: 'Ya',
    done: '2026-12-21',
    href: 'https://github.com/CC00100/site_',
  },
  {
    name: '2027分區賽',
    description: 'cyberdefender, tryHackme',
  },
];
