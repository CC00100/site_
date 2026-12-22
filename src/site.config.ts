// 網站的基本資料都在這裡改
export const SITE = {
  name: 'CC',
  title: 'CC',
  description: "CC's personal website", // 分享網址、搜尋結果裡顯示的介紹
  // 顯示在首頁名字下面的身分 / 標籤。每一個用 '單引號' 包起來，中間用逗號隔開
  // 不想顯示就寫成 identities: [],
  identities: ['DaanCyberSecurityClubLeader', 'CTF player', 'Music lover'],
  // 自我介紹（想好再改）
  bio: '這裡之後放自我介紹。',
  links: [
    { label: 'GitHub', href: 'https://github.com/cc00100' },
    // { label: 'Email', href: 'mailto:you@example.com' },
  ],
  // GitHub 帳號（/github/ 頁面的熱力圖用）
  github: 'cc00100',
};

export const NAV = [
  { label: 'About', href: '/' },
  { label: 'Events', href: '/events/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Missions', href: '/missions/' },
  { label: 'Friends', href: '/friends/' },
];
