// 友站。新增一個就在陣列裡多加一個 { ... }
//   name：網站名稱（滑鼠停在按鈕上會顯示）
//   url：網址
//   button：88x31 按鈕圖片。建議把對方的按鈕圖下載到 public/friends/ 裡，寫 '/friends/檔名.gif'
//           （直接連對方網站的圖也可以，但對方改網址就會壞掉）
//           沒有按鈕的話就不要寫，會自動用名字產生一個文字按鈕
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
];
