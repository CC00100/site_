// DOS 風格滑鼠：反白的字元方塊游標 + 移動時留下淡掉的方塊殘影
// 只在有滑鼠的裝置啟用（手機、平板不會出現）

const CELL_W = 8;   // IBM VGA 8x16 一個字元的寬
const CELL_H = 16;  // 一個字元的高
const TRAIL_MS = 450; // 殘影消失的時間

const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (fine.matches) {
  document.documentElement.classList.add('dos-cursor');

  const cursor = document.createElement('div');
  cursor.className = 'dos-cursor-block';
  cursor.hidden = true;
  document.body.appendChild(cursor);

  let lastX = -1;
  let lastY = -1;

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

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    // 對齊到 8x16 的字元格
    const x = Math.floor(e.clientX / CELL_W) * CELL_W;
    const y = Math.floor(e.clientY / CELL_H) * CELL_H;
    if (x === lastX && y === lastY) return;
    if (lastX >= 0) spawnTrail(lastX, lastY);
    lastX = x;
    lastY = y;
    cursor.hidden = false;
    place(cursor, x, y);
  }, { passive: true });

  // 滑鼠離開視窗就藏起來
  document.documentElement.addEventListener('pointerleave', () => {
    cursor.hidden = true;
    lastX = lastY = -1;
  });

  // 按下時游標變成外框
  window.addEventListener('pointerdown', () => cursor.classList.add('down'));
  window.addEventListener('pointerup', () => cursor.classList.remove('down'));
}
