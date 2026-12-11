/**
 * 全体の背景：舞うガラスの破片（DESIGN.md §5.7）。操作には反応しない。
 * 三角の破片がゆっくり漂って回り、ときどき三つの角の三角に割れて散る（シェルピンスキーのように割れていく）。
 * 割れるのは一部の破片で、二度まで。割れない破片は薄れて消え、新しい破片が生まれる。
 *
 * 色は帯ごとに決まっている（各帯の CSS 変数 --sh1, --sh2, --sh3）。
 * 帯ごとにその範囲で切り抜いて描くので、境目をまたぐ破片は境目の線で色が替わる。
 */
import { fit, reducedMotion } from '../lib/canvas';

type Pt = [number, number];
type Shard = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  /** 裏返り（横の縮み）の位相。光の筋の強さにも使う */
  flip: number;
  vf: number;
  /** 重心を原点にした頂点 */
  pts: Pt[];
  gen: number;
  /** 寿命が来たら割れるか。割れないものは薄れて消える */
  splits: boolean;
  age: number;
  life: number;
  /** スクロールに対する遅れ（奥行き） */
  depth: number;
  /** 帯の 3 色のどれを使うか */
  tone: number;
};
type Band = { top: number; bottom: number; colors: string[] };

const MAX_GEN = 2;

export function initShards(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d')!;
  const RM = reducedMotion();
  let w = 0;
  let h = 0;
  let S: Shard[] = [];
  let target = 0;
  let lastScroll = scrollY;
  let sections: HTMLElement[] = [];
  let palettes: string[][] = [];

  /** CSS の色（light-dark() を含む）を、canvas で使える rgb() に直す */
  const probe = document.createElement('span');
  probe.style.display = 'none';
  document.body.append(probe);
  const resolve = (c: string) => {
    probe.style.color = '';
    probe.style.color = c.trim();
    return getComputedStyle(probe).color;
  };

  function readPalettes() {
    sections = [...document.querySelectorAll<HTMLElement>('[data-shards]')];
    palettes = sections.map((s) => {
      const cs = getComputedStyle(s);
      return ['--sh1', '--sh2', '--sh3'].map((v) => resolve(cs.getPropertyValue(v) || 'currentColor'));
    });
  }

  function spawn(x = Math.random() * w, y = Math.random() * h): Shard {
    // 奥行き z（0 = 奥、1 = 手前）。手前ほど大きく、濃く、スクロールに速くついてくる。
    // 小さい奥の破片が多く、大きい手前の破片は少ない
    const z = Math.pow(Math.random(), 1.6);
    const size = 14 + z * 120;
    const a0 = Math.random() * Math.PI * 2;
    const raw: Pt[] = [0, 1, 2].map((k) => {
      const a = a0 + (k * Math.PI * 2) / 3 + (Math.random() - 0.5) * 1.1;
      const r = size * (0.55 + Math.random() * 0.6);
      return [Math.cos(a) * r, Math.sin(a) * r];
    });
    const cx = (raw[0][0] + raw[1][0] + raw[2][0]) / 3;
    const cy = (raw[0][1] + raw[1][1] + raw[2][1]) / 3;
    return {
      x,
      y,
      vx: (Math.random() - 0.5) * (0.1 + z * 0.3),
      vy: -(0.03 + z * 0.2) * (0.6 + Math.random() * 0.8),
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.006,
      flip: Math.random() * Math.PI * 2,
      vf: 0.004 + Math.random() * 0.01,
      pts: raw.map(([px, py]) => [px - cx, py - cy]),
      gen: 0,
      splits: Math.random() < 0.5,
      age: -Math.random() * 400,
      life: 500 + Math.random() * 700,
      depth: 0.05 + z * 0.5,
      tone: Math.floor(Math.random() * 3),
    };
  }

  /** 三角を、三つの角の三角に割る。真ん中の三角は抜け落ちる */
  function split(s: Shard): Shard[] {
    const [A, B, C] = s.pts;
    const mid = (p: Pt, q: Pt): Pt => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const ab = mid(A, B);
    const bc = mid(B, C);
    const ca = mid(C, A);
    const cos = Math.cos(s.rot);
    const sin = Math.sin(s.rot);
    const sx = Math.cos(s.flip);
    return [
      [A, ab, ca],
      [ab, B, bc],
      [ca, bc, C],
    ].map((tri) => {
      const gx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3;
      const gy = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;
      // 親の回転と裏返りを通して、子の重心を画面上の位置に直す
      const lx = gx * sx;
      const wx = lx * cos - gy * sin;
      const wy = lx * sin + gy * cos;
      const d = Math.hypot(wx, wy) || 1;
      return {
        ...s,
        x: s.x + wx,
        y: s.y + wy,
        vx: s.vx + (wx / d) * 0.35,
        vy: s.vy + (wy / d) * 0.35,
        vr: s.vr + (Math.random() - 0.5) * 0.01,
        pts: tri.map(([px, py]) => [px - gx, py - gy] as Pt),
        gen: s.gen + 1,
        splits: s.gen + 1 < MAX_GEN && Math.random() < 0.35,
        age: 0,
        life: 300 + Math.random() * 500,
        tone: (s.tone + 1 + Math.floor(Math.random() * 2)) % 3,
      };
    });
  }

  function resize() {
    [w, h] = fit(canvas, 1.5);
    target = Math.round(Math.min(24, Math.max(9, (w * h) / 55000)));
    if (S.length === 0) S = Array.from({ length: target }, () => spawn());
    readPalettes();
    if (RM) draw();
  }

  function step() {
    const ds = scrollY - lastScroll;
    lastScroll = scrollY;
    const next: Shard[] = [];
    for (const s of S) {
      s.age++;
      s.x += s.vx;
      s.y += s.vy - ds * s.depth;
      s.vx *= 0.995;
      s.vy = s.vy * 0.995 + (-0.08 - s.vy) * 0.002;
      s.rot += s.vr;
      s.flip += s.vf;
      // 画面の端を越えたら反対側から出す
      const m = 180;
      if (s.x < -m) s.x += w + 2 * m;
      if (s.x > w + m) s.x -= w + 2 * m;
      if (s.y < -m) s.y += h + 2 * m;
      if (s.y > h + m) s.y -= h + 2 * m;
      if (s.age > s.life) {
        // 割れる破片だけ割れる（増えすぎたら割らない）。ほかは寿命で消える
        if (s.splits && S.length < target * 2.2) next.push(...split(s));
        continue;
      }
      next.push(s);
    }
    S = next;
    const roots = S.filter((s) => s.gen === 0).length;
    if (roots < target * 0.8 && S.length < target * 2 && Math.random() < 0.05) S.push(spawn());
  }

  function bands(): Band[] {
    const out: Band[] = [];
    sections.forEach((s, i) => {
      const r = s.getBoundingClientRect();
      if (r.bottom > 0 && r.top < h) out.push({ top: Math.max(0, r.top), bottom: Math.min(h, r.bottom), colors: palettes[i] });
    });
    return out;
  }

  function drawShard(s: Shard, colors: string[]) {
    // 生まれてすぐと消える前は薄く
    const t = s.age / s.life;
    const fade = s.age < 0 ? 0 : Math.min(1, s.age / 60) * (s.splits ? 1 : Math.min(1, (1 - t) * 4));
    if (fade <= 0) return;
    const sx = Math.cos(s.flip);
    const glint = Math.pow(Math.abs(Math.sin(s.flip)), 12);
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(s.rot);
    ctx.scale(sx, 1);
    ctx.beginPath();
    ctx.moveTo(s.pts[0][0], s.pts[0][1]);
    ctx.lineTo(s.pts[1][0], s.pts[1][1]);
    ctx.lineTo(s.pts[2][0], s.pts[2][1]);
    ctx.closePath();
    const c = colors[s.tone];
    ctx.fillStyle = c;
    const near = (s.depth - 0.05) / 0.5;
    ctx.globalAlpha = fade * (0.05 + 0.04 * near + 0.05 * Math.abs(sx));
    ctx.fill();
    ctx.strokeStyle = c;
    ctx.lineWidth = 0.9 / Math.max(0.2, Math.abs(sx));
    ctx.globalAlpha = fade * (0.32 + 0.22 * near);
    ctx.stroke();
    // 光を受けた一辺
    if (glint > 0.05) {
      ctx.strokeStyle = colors[2];
      ctx.lineWidth = 1.6 / Math.max(0.2, Math.abs(sx));
      ctx.globalAlpha = fade * glint * 0.9;
      ctx.beginPath();
      ctx.moveTo(s.pts[0][0], s.pts[0][1]);
      ctx.lineTo(s.pts[1][0], s.pts[1][1]);
      ctx.stroke();
    }
    ctx.restore();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const b of bands()) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, b.top, w, b.bottom - b.top);
      ctx.clip();
      for (const s of S) if (s.y > b.top - 200 && s.y < b.bottom + 200) drawShard(s, b.colors);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  new ResizeObserver(resize).observe(canvas);
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    readPalettes();
    if (RM) draw();
  });

  if (RM) {
    // 動かさない。スクロールで帯の境目が動くので、そのたびに描き直す
    addEventListener('scroll', () => requestAnimationFrame(draw), { passive: true });
    return;
  }
  const frame = () => {
    if (!document.hidden) {
      step();
      draw();
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
