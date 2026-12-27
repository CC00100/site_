// 友站。新增一個就在陣列裡多加一個 { ... }，每個 { ... } 後面要有逗號
// 頁面上一個朋友一列：左邊按鈕，右邊名字和介紹
//   name：名字（顯示在按鈕右邊；沒有按鈕圖時也會寫在文字按鈕上，超過 10 個字會被截掉）
//   url：網址
//   button：按鈕圖片（可省略，省略就用名字做一個文字按鈕）
//           最好是 88x31 的按鈕圖。對方沒有的話，放頭貼（正方形的圖）也可以，
//           會自動做成「左邊頭貼、右邊名字」的按鈕（名字超過 3 個中文字或 6 個英文字會被截掉）
//           1. 把圖片放進 public/friends/
//           2. 這裡寫檔名就好，例如 'abc.gif'
//           也可以直接貼對方網站上圖片的網址，但對方改網址或刪圖就會壞掉（壞掉時會自動變回文字按鈕）
//           圖片找不到的話，在自己電腦預覽（npm run dev）的 Friends 頁面會顯示原因
//   note：一句介紹（可省略，顯示在名字下面）
export type Friend = {
  name: string;
  url: string;
  button?: string;
  note?: string;
};

export const friends: Friend[] = [
  {
    name: '原阿',
    url: 'https://github-io-sigma-ten.vercel.app/',
    button: 'https://github-io-sigma-ten.vercel.app/assets/brand/avatar.webp', // 頭貼
    note: '來世所及，皆為體驗',
  },
  {
    name: 'yimang',
    url: 'https://yimang.tw/',
    button: 'https://yimang.tw/images/avatar.webp', // 頭貼
    note: "yimang's blog", // 句子裡有 ' 的話，外面改用 " 包起來
  },
  {
    name: 'Flashingtw',
    url: 'https://flashing.tw/',
    button: 'https://flashing.tw/assets/avatar.png', // 頭貼
    note: '喜歡演算法的菜雞',
  },
  {
    name: 'Hawks',
    url: 'https://hawks.tw/',
    // 頭貼。原圖 https://hawks.tw/avatar.jpg 有 1MB 太大，這裡用對方網站自己縮好的小張版本（4KB）
    button: 'https://hawks.tw/_img/avatar.jpg/240.webp',
    note: 'Coding helps me survive; music makes me feel alive.',
  },
  {
    name: 'wei_303bc1',
    url: 'https://wei303bc1.fyi/blog/home/',
    // 頭貼。檔名是 .ico，但其實是一張 655x655 的 JPG，瀏覽器照樣看得懂
    button: 'https://wei303bc1.fyi/favicon.ico',
    note: 'Married with llm.',
  },
  {
    name: 'Robin',
    url: 'https://robin.nycu.cc/',
    button: 'https://robin.nycu.cc/avatar.jpg', // 頭貼
    // note: '一句介紹', ← 想好了就把最前面的 // 刪掉、改成你要的句子
  },
  {
    name: '迷茫的汪汪',
    url: 'https://blog.peterqgogzq.uk/',
    button: 'wangwang.webp', // 頭貼，圖片放在 public/friends/
    note: '一個喜歡自己研究東西的高中牲',
  },
  // 下面是範例，把最前面的 // 刪掉就會生效
  // 沒有按鈕圖（自動產生文字按鈕）：
  // { name: 'Example', url: 'https://example.com', note: '一句介紹' },
  // 有按鈕圖（圖片放在 public/friends/abc.gif）：
  // { name: 'ABC', url: 'https://abc.example', button: 'abc.gif', note: '一句介紹' },
];
