/**
 * 破いた紙の縁。CSS の clip-path に入れる polygon() をビルド時に作る。
 * 同じ seed からは同じ形が出るので、再読み込みで形が変わらない。
 */

function rng(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

const f = (n: number) => `${n.toFixed(2)}%`;

/**
 * 四辺を破いた紙片。amp は縁の揺れ（%）。inset は内側へ寄せる量（%）で、白い紙の芯を見せる二枚目に使う。
 */
export function tornRect(seed: number, amp = 1.4, inset = 0, steps = 16): string {
  const r = rng(seed);
  const j = () => (r() - 0.5) * 2 * amp;
  const lo = inset;
  const hi = 100 - inset;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) pts.push(`${f(lo + ((hi - lo) * i) / steps)} ${f(lo + Math.abs(j()))}`);
  for (let i = 1; i <= steps; i++) pts.push(`${f(hi - Math.abs(j()))} ${f(lo + ((hi - lo) * i) / steps)}`);
  for (let i = steps - 1; i >= 0; i--) pts.push(`${f(lo + ((hi - lo) * i) / steps)} ${f(hi - Math.abs(j()))}`);
  for (let i = steps - 1; i >= 1; i--) pts.push(`${f(lo + Math.abs(j()))} ${f(lo + ((hi - lo) * i) / steps)}`);
  return `polygon(${pts.join(',')})`;
}

/**
 * 帯の上端を破る細長い紙。上の辺だけがぎざぎざで、下は平ら。
 * 高さ 100% のうち、ぎざぎざは 0〜70% の間を揺れる。
 */
export function tornEdge(seed: number, steps = 64): string {
  const r = rng(seed);
  const pts: string[] = ['0% 100%'];
  let y = 40;
  for (let i = 0; i <= steps; i++) {
    y = Math.min(70, Math.max(0, y + (r() - 0.5) * 46));
    pts.push(`${f((100 * i) / steps)} ${f(y)}`);
  }
  pts.push('100% 100%');
  return `polygon(${pts.join(',')})`;
}
