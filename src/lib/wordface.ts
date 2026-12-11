/**
 * 顔の形の中に単語を敷き詰める（ビルド時に一度だけ計算する）。
 * 大きな字を少し、中くらいをその倍、小さな字をさらに倍……と段ごとに置き、隙間を細かな字で埋める。
 * 単語は顔の暗いところ（髪、目、口、服）にだけ置くので、字の集まりが顔の形を描く。
 * 同じ入力からは同じ配置になる。
 */
import type { Region } from '../data/about-words';

export type FaceGrid = { cols: number; rows: number; cell: number; grid: number[] };
export type PlacedWord = { text: string; region: Region; x: number; y: number; size: number };

/** 段ごとの字の大きさ（viewBox の単位）と、地域ごとに置く数。最後の段は置ける限り */
const TIERS: [number, number][] = [
  [40, 1],
  [27, 3],
  [18, 7],
  [12.5, 16],
  [9, 60],
];

/** これより暗い格子にだけ単語を置く（0〜255） */
const DARK = 118;

function rng(seed: number) {
  let s = seed;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2 ** 32);
}

/** 文字幅の目安。英数字は細く、和文は全角 */
const widthOf = (t: string, size: number) =>
  [...t].reduce((w, ch) => w + (/[\x20-\x7e]/.test(ch) ? (/[A-Z]/.test(ch) ? 0.86 : /[a-z0-9]/.test(ch) ? 0.7 : 0.4) : 1.0), 0) * size;

export function layoutWords(face: FaceGrid, words: Record<Region, string[]>): { placed: PlacedWord[]; w: number; h: number } {
  const { cols, rows, cell, grid } = face;
  const W = cols * cell;
  const H = rows * cell;
  /** 口のあたりから下が対人。上は左右で芸術と開発 */
  const regionAt = (x: number, y: number): Region | null => {
    const cx = Math.floor(x / cell);
    const cy = Math.floor(y / cell);
    if (cx < 0 || cy < 0 || cx >= cols || cy >= rows) return null;
    if (grid[cy * cols + cx] < DARK) return null;
    if (y > H * 0.53) return 'people';
    return x < W * 0.5 ? 'art' : 'dev';
  };

  const r = rng(20261212);
  const boxes: [number, number, number, number][] = [];
  const placed: PlacedWord[] = [];
  const next: Record<Region, number> = { art: 0, dev: 0, people: 0 };

  const fits = (x: number, y: number, w: number, h: number, region: Region) => {
    for (let sy = y; sy <= y + h; sy += Math.max(3, h / 3))
      for (let sx = x; sx <= x + w; sx += 4) if (regionAt(sx, sy) !== region) return false;
    const pad = 2;
    for (const [bx, by, bw, bh] of boxes)
      if (x < bx + bw + pad && x + w + pad > bx && y < by + bh + pad && y + h + pad > by) return false;
    return true;
  };

  for (const [size, count] of TIERS) {
    for (const region of ['art', 'dev', 'people'] as Region[]) {
      const list = words[region];
      let done = 0;
      let misses = 0;
      while (done < count && misses < 40) {
        const text = list[next[region] % list.length];
        const tryAt = (sz: number, tries: number) => {
          const w = widthOf(text, sz);
          const h = sz * 0.82;
          for (let k = 0; k < tries; k++) {
            const x = r() * (W - w);
            const y = r() * (H - h);
            if (fits(x, y, w, h, region)) {
              boxes.push([x, y, w, h]);
              placed.push({ text, region, x, y: y + h * 0.86, size: sz });
              return true;
            }
          }
          return false;
        };
        // 入らなかった語は、一番小さい字でもう一度だけ探す（長い語が一度も出ないのを防ぐ）
        const smallest = TIERS[TIERS.length - 1][0];
        const ok = tryAt(size, 500) || (size > smallest && tryAt(smallest, 500));
        next[region]++;
        if (ok) done++;
        else misses++;
      }
    }
  }
  return { placed, w: W, h: H };
}
