// DOS 風格滑鼠：反白的字元方塊游標 + 移動時留下淡掉的方塊殘影
// 電腦：跟著滑鼠走。手機/平板：跟著手指走，放開後游標淡出

const SNAP = true;         // true：游標一格一格跳（像 DOS）；false：滑順地跟著滑鼠
const TRAIL_MS = 450;      // 殘影消失的時間
const TRAIL_MAX = 12;      // 殘影方塊最多幾個（輪流重複使用，不會一直產生新的元素）
const TOUCH_HIDE_MS = 600; // 手指放開後，游標多久後消失
const SAVE_KEY = 'dos-cursor'; // 換頁時記住游標位置，新頁面一打開就顯示在原地

const root = document.documentElement;
const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const cursor = document.createElement('div');
cursor.className = 'dos-cursor-block';
cursor.hidden = true;
document.body.appendChild(cursor);

// 一個字元格的大小 = 全站字級（高）× 一半（寬）。原始大小是 8x16，全站放大時跟著變大
let cellH = 16;
let cellW = 8;
const measureCell = () => {
  cellH = parseFloat(getComputedStyle(root).fontSize) || 16;
  cellW = cellH / 2;
};
measureCell();
window.addEventListener('resize', measureCell);

// translate3d：交給顯示卡移動，不用重畫頁面
const place = (el: HTMLElement, x: number, y: number) => {
  el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
};

// ===== 殘影：固定幾個方塊輪流使用，淡出動畫也交給顯示卡跑 =====
const trails: { el: HTMLElement; fade?: Animation }[] = [];
let nextTrail = 0;
const spawnTrail = (x: number, y: number) => {
  if (reduceMotion.matches) return;
  if (trails.length < TRAIL_MAX) {
    const el = document.createElement('div');
    el.className = 'dos-cursor-trail';
    document.body.appendChild(el);
    trails.push({ el });
  }
  const t = trails[nextTrail];
  nextTrail = (nextTrail + 1) % TRAIL_MAX;
  t.fade?.cancel();
  place(t.el, x, y);
  t.fade = t.el.animate([{ opacity: 0.45 }, { opacity: 0 }], { duration: TRAIL_MS, easing: 'linear' });
};

// ===== 游標位置：滑鼠事件再多，每次畫面更新也只處理一次 =====
let targetX = 0;
let targetY = 0;
let fromMouse = false;
let shownX = -1; // 游標目前畫在哪（-1 = 沒有顯示）
let shownY = -1;
let trailX = -1; // 上一個殘影的位置
let trailY = -1;
let frame = 0;
let hideTimer: number | undefined;

const render = () => {
  frame = 0;
  const x = SNAP ? Math.floor(targetX / cellW) * cellW : targetX;
  const y = SNAP ? Math.floor(targetY / cellH) * cellH : targetY;
  cursor.hidden = false;
  // 方塊出現的同時才把系統游標藏起來，所以不會有完全看不到游標的時候
  if (fromMouse && fine.matches) root.classList.add('dos-cursor');
  if (x === shownX && y === shownY) return;
  // 每移動一格，在原本的位置留下一個殘影
  if (shownX >= 0 && (SNAP || Math.abs(shownX - trailX) >= cellW || Math.abs(shownY - trailY) >= cellH)) {
    spawnTrail(shownX, shownY);
    trailX = shownX;
    trailY = shownY;
  }
  shownX = x;
  shownY = y;
  place(cursor, x, y);
};

const moveTo = (clientX: number, clientY: number, mouse: boolean) => {
  targetX = clientX;
  targetY = clientY;
  fromMouse = mouse;
  window.clearTimeout(hideTimer);
  cursor.classList.remove('fade');
  if (!frame) frame = requestAnimationFrame(render);
};

const hide = () => {
  cancelAnimationFrame(frame);
  frame = 0;
  cursor.hidden = true;
  shownX = shownY = trailX = trailY = -1;
};

// 滑鼠 / 觸控筆
window.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch') return; // 手指交給下面的 touch 事件處理
  moveTo(e.clientX, e.clientY, true);
}, { passive: true });
// 手指放開時也會觸發 pointerleave，那時要讓游標慢慢淡出，所以這裡只處理滑鼠
root.addEventListener('pointerleave', (e) => {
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
  if (t) moveTo(t.clientX, t.clientY, false);
};
window.addEventListener('touchstart', onTouch, { passive: true });
window.addEventListener('touchmove', onTouch, { passive: true });
window.addEventListener('touchend', (e) => {
  if (e.touches.length > 0) return;
  cursor.classList.add('fade');
  hideTimer = window.setTimeout(hide, TOUCH_HIDE_MS);
}, { passive: true });

// ===== 換頁時記住游標位置 =====
// 換頁後滑鼠其實還在同一個地方，直接把游標畫回去，不用等滑鼠動了才出現
const restore = () => {
  let saved: number[] | undefined;
  try {
    saved = sessionStorage.getItem(SAVE_KEY)?.split(',').map(Number);
  } catch {
    // 瀏覽器不讓用 sessionStorage（例如某些隱私模式）就算了
  }
  if (saved?.length === 2 && saved.every(Number.isFinite) && fine.matches) moveTo(saved[0], saved[1], true);
  else hide();
};
window.addEventListener('pagehide', () => {
  try {
    // 只記滑鼠的位置；手指放開後游標本來就會消失
    if (fromMouse && shownX >= 0) sessionStorage.setItem(SAVE_KEY, `${targetX},${targetY}`);
    else sessionStorage.removeItem(SAVE_KEY);
  } catch {
    // 同上
  }
});
// 按「上一頁」時瀏覽器可能直接拿出舊頁面（不會重新執行這個檔案），也要更新位置
window.addEventListener('pageshow', (e) => {
  if (e.persisted) restore();
});
restore();
