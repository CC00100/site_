// 方向鍵操作（DOS 選單風格）
//   ← →    切換導覽列的頁面
//   ↑ ↓    在列表裡移動反白選取（沒有列表的頁面、或已經到最上/最下一列時，照常捲動）
//   Enter  打開選取的那一列
//   Esc    取消選取

// 可以被選取的「列」
const ROW_SELECTOR = 'main .list li, main .hl-row, main .buttons li';
const SELECTED = 'kb-selected';

let index = -1;

const rows = () => Array.from(document.querySelectorAll<HTMLElement>(ROW_SELECTOR));

const clearSelection = () => {
  rows().forEach((r) => r.classList.remove(SELECTED));
  index = -1;
};

const select = (i: number) => {
  const list = rows();
  if (list.length === 0) return;
  list.forEach((r) => r.classList.remove(SELECTED));
  index = Math.max(0, Math.min(i, list.length - 1));
  const row = list[index];
  row.classList.add(SELECTED);
  row.scrollIntoView({ block: 'nearest' });
};

const goNav = (step: number) => {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('header nav a'));
  if (links.length === 0) return;
  const current = links.findIndex((a) => a.classList.contains('active'));
  // 不在任何導覽頁（例如 credits、404）：→ 到第一個，← 到最後一個
  const base = current === -1 ? (step > 0 ? -1 : links.length) : current;
  const next = (base + step + links.length) % links.length;
  window.location.href = links[next].href;
};

window.addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const target = e.target as HTMLElement | null;
  if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;

  switch (e.key) {
    case 'ArrowLeft':
    case 'ArrowRight':
      e.preventDefault();
      goNav(e.key === 'ArrowRight' ? 1 : -1);
      break;

    case 'ArrowDown':
    case 'ArrowUp': {
      const count = rows().length;
      if (count === 0) return; // 沒有列表：照常捲動
      const down = e.key === 'ArrowDown';
      if (index >= 0) {
        // 已經在最下面再按 ↓、或在最上面再按 ↑：交給瀏覽器捲動頁面
        if ((down && index === count - 1) || (!down && index === 0)) return;
      }
      e.preventDefault();
      select(index < 0 ? 0 : index + (down ? 1 : -1));
      break;
    }

    case 'Enter': {
      if (index < 0) return;
      // 用 Tab 移到某個連結上時，Enter 交給那個連結
      if (target && target.closest('a, button')) return;
      const row = rows()[index];
      const link = row?.querySelector<HTMLAnchorElement>('a.row-link, a[href]');
      if (link) {
        e.preventDefault();
        link.click();
      }
      break;
    }

    case 'Escape':
      clearSelection();
      break;
  }
});

// 滑鼠真的移動了才取消鍵盤選取，避免同時有兩個反白
// （捲動時瀏覽器也會送 mousemove，但座標不變，要排除）
let mx = -1;
let my = -1;
window.addEventListener('mousemove', (e) => {
  const moved = e.screenX !== mx || e.screenY !== my;
  mx = e.screenX;
  my = e.screenY;
  if (moved && index >= 0) clearSelection();
}, { passive: true });
