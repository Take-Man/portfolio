/**
 * 顔の元写真を網点の SVG に変える（DESIGN.md §5.2 のグリッド案の仮版）。
 * 元写真と人物のマスクは references/face/ に置き、配信しない。出力の assets/face/halftone.svg だけを使う。
 * あわせて src/data/face-grid.json に、格子ごとの暗さ（人物の外は -1）を書き出す。About の単語の置き場所に使う。
 * さらに、元写真を二色刷り風（墨紺〜生成りの4階調）にした assets/face/print.webp と、
 * その暗い部分を白にした assets/face/dark.png を書き出す。dark.png は、暗い部分に重なる字の色を反転させるマスク。
 * 使い方: node scripts/face-halftone.mjs
 */
import sharp from 'sharp';
import { writeFile, mkdir } from 'node:fs/promises';

const SRC = 'references/face/source-front.jpg';
const MASK = 'references/face/mask-front.png';
const crop = { left: 390, top: 0, width: 720, height: 960 };
const COLS = 64;
const ROWS = Math.round((COLS * crop.height) / crop.width);

const photo = await sharp(SRC).extract(crop).grayscale().normalise().resize(COLS, ROWS).raw().toBuffer();
const mask = await sharp(MASK).extract(crop).grayscale().resize(COLS, ROWS).raw().toBuffer();

const cell = 10;
const dots = [];
for (let y = 0; y < ROWS; y++) {
  for (let x = 0; x < COLS; x++) {
    const i = y * COLS + x;
    if (mask[i] < 128) continue;
    const dark = Math.pow(1 - photo[i] / 255, 1.8);
    const r = (cell / 2) * Math.min(1, dark * 1.35);
    if (r < 0.9) continue;
    dots.push(`<circle cx="${x * cell + cell / 2}" cy="${y * cell + cell / 2}" r="${r.toFixed(2)}"/>`);
  }
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${COLS * cell} ${ROWS * cell}" width="${COLS * cell}" height="${ROWS * cell}"><g fill="#0e1240">${dots.join('')}</g></svg>`;
await mkdir('assets/face', { recursive: true });
await writeFile('assets/face/halftone.svg', svg);
// 二色刷り風：人物だけを残し、4 階調に落として墨紺〜生成りに割り当てる
const OUT_W = COLS * cell;
const OUT_H = ROWS * cell;
const big = await sharp(SRC).extract(crop).grayscale().normalise().resize(OUT_W, OUT_H, { fit: 'fill' }).raw().toBuffer();
const bigMask = await sharp(MASK).extract(crop).grayscale().resize(OUT_W, OUT_H, { fit: 'fill' }).blur(1.2).raw().toBuffer();
const ink = [14, 18, 64];
const paper = [243, 239, 228];
const LEVELS = 4;
const rgba = Buffer.alloc(OUT_W * OUT_H * 4);
const dark = Buffer.alloc(OUT_W * OUT_H);
for (let i = 0; i < OUT_W * OUT_H; i++) {
  const q = Math.min(LEVELS - 1, Math.floor((big[i] / 256) * LEVELS)) / (LEVELS - 1);
  for (let c = 0; c < 3; c++) rgba[i * 4 + c] = Math.round(ink[c] + (paper[c] - ink[c]) * q);
  rgba[i * 4 + 3] = bigMask[i];
  dark[i] = bigMask[i] > 128 && q === 0 ? 255 : 0;
}
await sharp(rgba, { raw: { width: OUT_W, height: OUT_H, channels: 4 } }).webp({ quality: 82 }).toFile('assets/face/print.webp');
await sharp(dark, { raw: { width: OUT_W, height: OUT_H, channels: 1 } }).png().toFile('assets/face/dark.png');

const grid = [];
for (let i = 0; i < COLS * ROWS; i++) grid.push(mask[i] < 128 ? -1 : 255 - photo[i]);
await writeFile('src/data/face-grid.json', JSON.stringify({ cols: COLS, rows: ROWS, cell, grid }));
console.log(COLS, ROWS, dots.length, `${(svg.length / 1024).toFixed(0)}KB`);
