/**
 * Hero：巻き込む渦（DESIGN.md §5.1）
 * なめらかな角度場を粒子が流れ、なぞると周りを巻き込む渦、クリックで波紋の衝撃波。
 */
import { fit, local, loop, reducedMotion } from '../lib/canvas';

type Particle = { x: number; y: number; age: number; life: number; red: boolean };
type Shock = { x: number; y: number; r: number; max: number };

export function initFlow(canvas: HTMLCanvasElement, area: HTMLElement): void {
  const ctx = canvas.getContext('2d')!;
  const RM = reducedMotion();
  let w = 0;
  let h = 0;
  let t = 0;
  let P: Particle[] = [];
  let shocks: Shock[] = [];
  /** 渦。中心 (x, y) は目標 (tx, ty) を少し遅れて追う。s は強さ、dir は回る向き */
  const vx = { x: -9999, y: -9999, tx: -9999, ty: -9999, s: 0, on: false, dir: 1 };

  const spawn = (): Particle => ({
    x: Math.random() * w,
    y: Math.random() * h,
    age: 0,
    life: 90 + Math.random() * 240,
    red: Math.random() < 0.07,
  });

  function resize() {
    [w, h] = fit(canvas, 1.5);
    const n = Math.min(2600, Math.round((w * h) / 480));
    P = Array.from({ length: n }, spawn);
    ctx.clearRect(0, 0, w, h);
  }

  const field = (x: number, y: number) =>
    Math.sin(x * 0.0021 + t * 0.31) * 1.7 +
    Math.cos(y * 0.0026 - t * 0.23) * 1.5 +
    Math.sin((x + y) * 0.0011 + t * 0.17) * 1.3 +
    Math.cos((x - y) * 0.0017 - t * 0.11);

  function step() {
    t += 0.004;
    vx.x += (vx.tx - vx.x) * 0.12;
    vx.y += (vx.ty - vx.y) * 0.12;
    vx.s *= vx.on ? 0.985 : 0.95;

    // 尾を少しずつ消す
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0,0,0,.07)';
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';
    ctx.lineWidth = 0.9;

    shocks = shocks.filter((s) => (s.r += 9) < s.max);
    const R = Math.max(160, Math.min(w, h) * 0.42);
    const white: number[] = [];
    const red: number[] = [];

    for (const p of P) {
      const a = field(p.x, p.y);
      let ux = Math.cos(a) * 1.2;
      let uy = Math.sin(a) * 1.2;

      if (vx.s > 0.02) {
        const dx = p.x - vx.x;
        const dy = p.y - vx.y;
        const d = Math.hypot(dx, dy) + 1;
        if (d < R) {
          // 接線方向の力と内向きの力で巻き込む
          const f = (1 - d / R) ** 1.4 * vx.s;
          const sw = Math.min(9, 260 / (d + 30)) * f * vx.dir;
          ux = ux * (1 - f * 0.8) + (-dy / d) * sw * 4 - (dx / d) * f * 2.2;
          uy = uy * (1 - f * 0.8) + (dx / d) * sw * 4 - (dy / d) * f * 2.2;
          if (d < 10) p.age = p.life; // 中心に届いたら生まれ直す
        }
      }

      for (const s of shocks) {
        const sx = p.x - s.x;
        const sy = p.y - s.y;
        const d = Math.hypot(sx, sy) || 1;
        const g = Math.abs(d - s.r);
        if (g < 40) {
          const k = (1 - g / 40) * (1 - s.r / s.max) * 9;
          ux += (sx / d) * k;
          uy += (sy / d) * k;
        }
      }

      const ox = p.x;
      const oy = p.y;
      p.x += ux;
      p.y += uy;
      p.age++;
      (p.red ? red : white).push(ox, oy, p.x, p.y);
      if (p.age > p.life || p.x < -10 || p.x > w + 10 || p.y < -10 || p.y > h + 10) Object.assign(p, spawn());
    }

    const stroke = (arr: number[], color: string) => {
      ctx.strokeStyle = color;
      ctx.beginPath();
      for (let i = 0; i < arr.length; i += 4) {
        ctx.moveTo(arr[i], arr[i + 1]);
        ctx.lineTo(arr[i + 2], arr[i + 3]);
      }
      ctx.stroke();
    };
    stroke(white, 'rgba(243,239,228,.42)');
    stroke(red, 'rgba(255,90,42,.9)');
  }

  new ResizeObserver(() => {
    resize();
    if (RM) for (let i = 0; i < 90; i++) step();
  }).observe(canvas);
  loop(canvas, step);

  let last: { x: number; y: number } | null = null;
  area.addEventListener('pointermove', (e) => {
    const { x, y } = local(canvas, e);
    if (last) {
      const mx = x - last.x;
      const my = y - last.y;
      const speed = Math.hypot(mx, my);
      if (vx.s < 0.05) {
        vx.x = x;
        vx.y = y;
      }
      // 回る向きはなぞる向き（外積の符号）
      const cross = (x - vx.x) * my - (y - vx.y) * mx;
      if (Math.abs(cross) > 40) vx.dir = cross > 0 ? 1 : -1;
      vx.s = Math.min(1.6, vx.s + speed * 0.006); // なぞった距離だけ強くなる
    }
    last = { x, y };
    vx.tx = x;
    vx.ty = y;
    vx.on = true;
  });
  area.addEventListener('pointerleave', () => {
    vx.on = false;
    last = null;
  });
  area.addEventListener('pointerdown', (e) => {
    const { x, y } = local(canvas, e);
    shocks.push({ x, y, r: 0, max: Math.max(w, h) * 0.6 });
    if (RM) for (let i = 0; i < 40; i++) step();
  });
}
