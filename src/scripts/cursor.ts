// DOS 風格滑鼠：反白的字元方塊游標 + 移動時留下淡掉的方塊殘影
// 電腦：跟著滑鼠走。手機/平板：跟著手指走，放開後游標淡出

const TRAIL_MS = 450;      // 殘影消失的時間
const TOUCH_HIDE_MS = 600; // 手指放開後，游標多久後消失

const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// 有滑鼠的裝置才把系統游標藏起來
if (fine.matches) document.documentElement.classList.add('dos-cursor');

const cursor = document.createElement('div');
cursor.className = 'dos-cursor-block';
cursor.hidden = true;
document.body.appendChild(cursor);

let lastX = -1;
let lastY = -1;
let hideTimer: number | undefined;

// 一個字元格的大小 = 全站字級（高）× 一半（寬）。原始大小是 8x16，全站放大時跟著變大
let cellH = 16;
let cellW = 8;
const measureCell = () => {
  cellH = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  cellW = cellH / 2;
};
measureCell();
window.addEventListener('resize', measureCell);

const place = (el: HTMLElement, x: number, y: number) => {
  el.style.transform = `translate(${x}px, ${y}px)`;
};

const spawnTrail = (x: number, y: number) => {
  if (reduceMotion.matches) return;
  const t = document.createElement('div');
  t.className = 'dos-cursor-trail';
  t.style.animationDuration = `${TRAIL_MS}ms`;
  place(t, x, y);
  t.addEventListener('animationend', () => t.remove());
  document.body.appendChild(t);
};

const moveTo = (clientX: number, clientY: number) => {
  // 對齊到字元格
  const x = Math.floor(clientX / cellW) * cellW;
  const y = Math.floor(clientY / cellH) * cellH;
  window.clearTimeout(hideTimer);
  cursor.classList.remove('fade');
  cursor.hidden = false;
  if (x === lastX && y === lastY) return;
  if (lastX >= 0) spawnTrail(lastX, lastY);
  lastX = x;
  lastY = y;
  place(cursor, x, y);
};

const hide = () => {
  cursor.hidden = true;
  lastX = lastY = -1;
};

// 滑鼠 / 觸控筆
window.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch') return; // 手指交給下面的 touch 事件處理
  moveTo(e.clientX, e.clientY);
}, { passive: true });
// 手指放開時也會觸發 pointerleave，那時要讓游標慢慢淡出，所以這裡只處理滑鼠
document.documentElement.addEventListener('pointerleave', (e) => {
  if (e.pointerType !== 'touch') hide();
});
// 按下滑鼠時游標變外框（手指不用，捲動時收不到 pointerup 會卡住）
window.addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'touch') cursor.classList.add('down');
});
const release = () => cursor.classList.remove('down');
window.addEventListener('pointerup', release);
window.addEventListener('pointercancel', release);

// 手指（用 touch 事件，捲動頁面時也會持續追蹤）
const onTouch = (e: TouchEvent) => {
  const t = e.touches[0];
  if (t) moveTo(t.clientX, t.clientY);
};
window.addEventListener('touchstart', onTouch, { passive: true });
window.addEventListener('touchmove', onTouch, { passive: true });
window.addEventListener('touchend', (e) => {
  if (e.touches.length > 0) return;
  cursor.classList.add('fade');
  hideTimer = window.setTimeout(hide, TOUCH_HIDE_MS);
}, { passive: true });
