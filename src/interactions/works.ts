/**
 * Works：一覧とモチーフのボードの連動（DESIGN.md §5.4）と、ギャラリーの送り。
 * - 行に触れるとボードのモチーフが光り、ほかは沈む
 * - モチーフを押すと該当の行が開き、そこまでスクロールする
 * - 開くのは一度に一つだけ。一つ開くとほかは閉じる（details の name でも同じになるが、未対応のブラウザのため）
 */
import { reducedMotion } from '../lib/canvas';

export function initWorks(board: HTMLElement, list: HTMLElement): void {
  const RM = reducedMotion();
  const rows = [...list.querySelectorAll<HTMLDetailsElement>('details[data-i]')];
  const marks = [...board.querySelectorAll<HTMLButtonElement>('.m[data-i]')];
  let active = -1;

  const highlight = (i: number) => {
    rows.forEach((d, k) => d.classList.toggle('on', k === i));
    marks.forEach((m, k) => {
      m.classList.toggle('on', k === i);
      m.setAttribute('aria-expanded', String(rows[k]?.open ?? false));
    });
    board.classList.toggle('dim', i >= 0);
  };

  marks.forEach((m, i) => {
    m.addEventListener('pointerenter', () => highlight(i));
    m.addEventListener('focus', () => highlight(i));
    m.addEventListener('click', () => {
      const d = rows[i];
      if (!d) return;
      d.open = true;
      active = i;
      highlight(i);
      d.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
      d.querySelector('summary')?.focus({ preventScroll: true });
    });
  });
  board.addEventListener('pointerleave', () => highlight(active));
  board.addEventListener('focusout', (e) => {
    if (!board.contains(e.relatedTarget as Node)) highlight(active);
  });

  list.addEventListener('pointerover', (e) => {
    const d = (e.target as Element).closest<HTMLDetailsElement>('details[data-i]');
    if (d) highlight(Number(d.dataset.i));
  });
  list.addEventListener('pointerleave', () => highlight(active));
  list.addEventListener(
    'toggle',
    (e) => {
      const d = e.target as HTMLDetailsElement;
      if (!rows.includes(d)) return;
      if (d.open) {
        rows.forEach((o) => o !== d && o.open && (o.open = false));
        active = Number(d.dataset.i);
      }
      else if (Number(d.dataset.i) === active) active = -1;
      highlight(active);
    },
    true,
  );

  // ギャラリー
  list.querySelectorAll<HTMLElement>('[data-gallery]').forEach((g) => {
    const track = g.querySelector<HTMLElement>('.track');
    if (!track) return;
    const step = (dir: number) => {
      const item = track.firstElementChild as HTMLElement | null;
      const w = item ? item.getBoundingClientRect().width + 18 : track.clientWidth * 0.8;
      track.scrollBy({ left: dir * w, behavior: RM ? 'auto' : 'smooth' });
    };
    g.querySelectorAll<HTMLButtonElement>('button[data-dir]').forEach((b) =>
      b.addEventListener('click', () => step(Number(b.dataset.dir))),
    );
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        step(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        step(-1);
      }
    });
  });
}
