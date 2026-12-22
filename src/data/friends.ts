// 友站。新增一個就在陣列裡多加一個 { ... }，每個 { ... } 後面要有逗號
//   name：網站名稱（滑鼠停在按鈕上會顯示；沒有按鈕圖時會寫在文字按鈕上，超過 10 個字會被截掉）
//   url：網址
//   button：88x31 按鈕圖片（可省略，省略就用名字做一個文字按鈕）
//           1. 把圖片放進 public/friends/
//           2. 這裡寫檔名就好，例如 'abc.gif'
//           也可以直接貼對方網站上圖片的網址，但對方改網址或刪圖就會壞掉（壞掉時會自動變回文字按鈕）
//           圖片找不到的話，在自己電腦預覽（npm run dev）的 Friends 頁面會顯示原因
//   note：一句介紹（可省略，滑鼠停在按鈕上會顯示）
export type Friend = {
  name: string;
  url: string;
  button?: string;
  note?: string;
};

export const friends: Friend[] = [
  // 範例（沒有按鈕圖，會自動產生文字按鈕）：
  { name: 'Example', url: 'https://example.com', note: '範例，改成你朋友的網站' },
  // 有按鈕圖的範例（圖片放在 public/friends/abc.gif；把這行最前面的 // 刪掉就會生效）：
  // { name: 'ABC', url: 'https://abc.example', button: 'abc.gif', note: '一句介紹' },
];
