/**
 * assets/ に置いた画像を探す。置いていなければ undefined を返し、呼び出し側が仮の図を出す。
 * 読み込まれるのはここで見つかった画像だけで、assets/face/ の元写真などは配信されない。
 */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/assets/**/*.{svg,png,webp,jpg,jpeg,avif}', {
  eager: true,
});

const EXTS = ['svg', 'png', 'webp', 'jpg', 'jpeg', 'avif'];

export type FoundAsset = { meta: ImageMetadata; vector: boolean };

/** base は assets/ からの相対パス（拡張子なし） */
export function findAsset(base: string): FoundAsset | undefined {
  for (const ext of EXTS) {
    const mod = files[`/assets/${base}.${ext}`];
    if (mod) return { meta: mod.default, vector: ext === 'svg' };
  }
  return undefined;
}
