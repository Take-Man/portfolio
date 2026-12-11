/**
 * People：つながる点（DESIGN.md §5.5）
 * 点は最初「PEOPLE」の太文字の形に並ぶ。カーソルが触れると形がほどけて漂い、近い点は朱になって引き寄せられる。
 * クリックすると、点はまた文字の形に戻る。線は近い点同士だけを結ぶ。
 */
import { fit, local, loop, reducedMotion } from '../lib/canvas';

type Dot = { x: number; y: number; vx: number; vy: number; r: number; hx: number; hy: number };

const WORD = 'PEOPLE';

/** 決まった種から作る乱数（点の間引き方を毎回同じにする） */
function rng(seed: number) {
  let s = seed;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2 ** 32);
}

/** 文字を塗った画素から、点の帰る場所を拾う */
function sampleWord(w: number, h: number, n: number): [number, number][] {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  const g = c.getContext('2d')!;
  // Syne は横に広いので、横を詰めて背を高くする
  const SQ = 0.66;
  let size = h * 0.82;
  g.font = `800 ${size}px Syne, sans-serif`;
  const tw = g.measureText(WORD).width * SQ;
  if (tw > w * 0.94) {
    size *= (w * 0.94) / tw;
    g.font = `800 ${size}px Syne, sans-serif`;
  }
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.setTransform(SQ, 0, 0, 1, w / 2, 0);
  g.fillText(WORD, 0, h / 2 + size * 0.04);
  g.setTransform(1, 0, 0, 1, 0, 0);
  const data = g.getImageData(0, 0, c.width, c.height).data;
  const step = Math.max(2, Math.round(size / 40));
  const filled: [number, number][] = [];
  for (let y = 0; y < c.height; y += step)
    for (let x = 0; x < c.width; x += step) if (data[(y * c.width + x) * 4 + 3] > 128) filled.push([x, y]);
  // 決まった順で混ぜてから n 個取る（偏りなく間引く）
  const r = rng(3);
  for (let i = filled.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [filled[i], filled[j]] = [filled[j], filled[i]];
  }
  return filled.slice(0, n);
}

export function initNetwork(canvas: HTMLCanvasElement, area: HTMLElement): void {
  const ctx = canvas.getContext('2d')!;
  const RM = reducedMotion();
  let N: Dot[] = [];
  let w = 0;
  let h = 0;
  let tick = 0;
  let pointer = { x: -999, y: -999 };
  /** 文字の形へ戻す力。触れると 0 へ下がり、クリックで戻る */
  let hold = 1;
  let free = false;

  function resize() {
    [w, h] = fit(canvas, 2);
    const n = Math.round(Math.min(900, Math.max(260, (w * h) / 520)));
    const homes = sampleWord(w, h, n);
    N = homes.map(([hx, hy], i) => ({
      x: N[i]?.x ?? hx,
      y: N[i]?.y ?? hy,
      vx: 0,
      vy: 0,
      r: 0.9 + Math.random() * 1.6,
      hx,
      hy,
    }));
    if (RM) draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const ink = getComputedStyle(canvas).color;
    hold = free ? Math.max(0, hold - 0.01) : Math.min(1, hold + 0.02);

    for (const a of N) {
      // 文字の形へ戻るばね
      a.vx += (a.hx - a.x) * 0.012 * hold;
      a.vy += (a.hy - a.y) * 0.012 * hold;
      const dx = pointer.x - a.x;
      const dy = pointer.y - a.y;
      const d = Math.hypot(dx, dy);
      if (d < 200 && d > 30) {
        a.vx += (dx / d) * 0.03;
        a.vy += (dy / d) * 0.03;
      }
      if (!free || hold < 0.3) {
        a.vx += Math.sin(tick * 0.013 + a.r * 9) * 0.006;
        a.vy += Math.cos(tick * 0.011 + a.r * 7) * 0.006;
      }
      a.vx *= 0.94 - 0.03 * (1 - hold);
      a.vy *= 0.94 - 0.03 * (1 - hold);
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;
      a.x = Math.max(0, Math.min(w, a.x));
      a.y = Math.max(0, Math.min(h, a.y));
    }

    // 近い点同士だけを結ぶ。格子に振り分けて、隣の升目だけを調べる
    const D = 20;
    const cols = Math.ceil(w / D) + 1;
    const cells = new Map<number, number[]>();
    N.forEach((a, i) => {
      const k = Math.floor(a.y / D) * cols + Math.floor(a.x / D);
      (cells.get(k) ?? cells.set(k, []).get(k)!).push(i);
    });
    ctx.strokeStyle = ink;
    ctx.lineWidth = 0.6;
    ctx.globalAlpha = 0.28;
    ctx.beginPath();
    N.forEach((a, i) => {
      const cx = Math.floor(a.x / D);
      const cy = Math.floor(a.y / D);
      for (let oy = 0; oy <= 1; oy++)
        for (let ox = -1; ox <= 1; ox++) {
          if (oy === 0 && ox < 0) continue;
          for (const j of cells.get((cy + oy) * cols + cx + ox) ?? []) {
            if (j <= i && oy === 0 && ox === 0) continue;
            const b = N[j];
            if (Math.hypot(a.x - b.x, a.y - b.y) < D) {
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
            }
          }
        }
    });
    ctx.stroke();

    ctx.strokeStyle = '#ff5a2a';
    ctx.lineWidth = 1;
    for (const a of N) {
      const d = Math.hypot(a.x - pointer.x, a.y - pointer.y);
      if (d < 160) {
        ctx.globalAlpha = (1 - d / 160) * 0.85;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.stroke();
      }
    }

    ctx.globalAlpha = 1;
    for (const a of N) {
      const near = Math.hypot(a.x - pointer.x, a.y - pointer.y) < 160;
      ctx.fillStyle = near ? '#ff5a2a' : ink;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, 7);
      ctx.fill();
    }
    if (pointer.x > -999) {
      ctx.fillStyle = '#ff5a2a';
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, 5, 0, 7);
      ctx.fill();
    }
    tick++;
  }

  // 書体が読み込まれてから文字の形を拾い直す
  new ResizeObserver(resize).observe(canvas);
  document.fonts?.load('800 100px Syne').then(resize, () => {});
  loop(area, draw);
  area.addEventListener('pointermove', (e) => {
    pointer = local(canvas, e);
    free = true;
    if (RM) draw();
  });
  area.addEventListener('pointerleave', () => {
    pointer = { x: -999, y: -999 };
    if (RM) draw();
  });
  area.addEventListener('click', () => {
    free = false;
    pointer = { x: -999, y: -999 };
    if (RM) {
      for (const a of N) ((a.x = a.hx), (a.y = a.hy));
      draw();
    }
  });
}
