/** canvas の共通処理：reduced motion、画面内だけ回すループ、DPR の上限 */

export const reducedMotion = (): boolean =>
  matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * el が画面内にあり、タブが表示されている間だけ step を毎フレーム呼ぶ。
 * reduced motion のときは回さない（呼び出し側が静止画を一度描く）。
 */
export function loop(el: Element, step: () => void): void {
  let visible = false;
  new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? false;
  }).observe(el);
  if (reducedMotion()) return;
  const frame = () => {
    if (visible && !document.hidden) step();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

/** canvas の解像度を表示サイズに合わせる。DPR は maxDpr で頭打ち。CSS ピクセルの [幅, 高さ] を返す */
export function fit(canvas: HTMLCanvasElement, maxDpr: number): [number, number] {
  const r = Math.min(devicePixelRatio || 1, maxDpr);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = w * r;
  canvas.height = h * r;
  canvas.getContext('2d')!.setTransform(r, 0, 0, r, 0, 0);
  return [w, h];
}

/** イベントの位置を canvas 内の座標にする */
export function local(canvas: HTMLCanvasElement, e: { clientX: number; clientY: number }) {
  const r = canvas.getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top };
}
