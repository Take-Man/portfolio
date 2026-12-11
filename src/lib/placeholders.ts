/**
 * 素材が届くまでの仮の図。線画の SVG（線の色は currentColor）。
 * 本物の画像を assets/ に置くと、そちらが優先される。
 */

const P = {
  // 音楽
  piano:
    '<rect x="8" y="38" width="104" height="46" rx="2"/><path d="M21 38v46M34 38v46M47 38v46M60 38v46M73 38v46M86 38v46M99 38v46"/><g fill="currentColor" stroke="none"><rect x="17.5" y="38" width="7" height="26"/><rect x="30.5" y="38" width="7" height="26"/><rect x="56.5" y="38" width="7" height="26"/><rect x="69.5" y="38" width="7" height="26"/><rect x="82.5" y="38" width="7" height="26"/></g>',
  drums:
    '<circle cx="62" cy="80" r="28"/><circle cx="62" cy="80" r="9"/><ellipse cx="24" cy="54" rx="15" ry="5"/><path d="M11 54v16c0 3 6 5 13 5s13-2 13-5V54M16 74l-6 30M32 74l6 30"/><ellipse cx="96" cy="28" rx="19" ry="4"/><path d="M96 28v80M88 108h16"/>',
  guitar:
    '<path d="M38 106c-22 0-26-24-12-34-6-14 6-26 18-20 8-6 20 0 16 12 14 4 12 30-4 38-6 3-12 4-18 4z"/><circle cx="42" cy="82" r="7"/><path d="M50 74 92 22"/><rect x="88" y="10" width="12" height="18" rx="2" transform="rotate(39 94 19)"/>',
  bass:
    '<path d="M30 110c-20 0-24-22-11-31-5-13 6-24 17-18 7-5 18 0 14 11 13 4 11 28-4 35-5 2-11 3-16 3z"/><path d="M40 86h10M42 80l66-72"/><path d="M98 12l6 4M103 7l6 4M94 17l6 4M108 2l5 4M89 22l6 4"/>',
  sm58:
    '<circle cx="60" cy="30" r="17"/><path d="M45 24h30M44 32h32M49 17h22M48 42h24"/><path d="M47 46l6 58h14l6-58M50 58h20"/>',
  pc: '<rect x="22" y="24" width="76" height="50" rx="3"/><rect x="28" y="30" width="64" height="38"/><path d="M12 80h96l-8 12H20z"/>',
  // キャラクター
  monkey:
    '<circle cx="60" cy="68" r="24"/><circle cx="33" cy="66" r="9"/><circle cx="87" cy="66" r="9"/><path d="M48 76c4 8 20 8 24 0M50 64c-6-6 26-6 20 0"/><circle cx="52" cy="62" r="2" fill="currentColor"/><circle cx="68" cy="62" r="2" fill="currentColor"/><rect x="45" y="16" width="30" height="24"/><path d="M34 42h52"/>',
  mouse:
    '<circle cx="60" cy="72" r="22"/><circle cx="36" cy="42" r="15"/><circle cx="84" cy="42" r="15"/><circle cx="52" cy="68" r="2" fill="currentColor"/><circle cx="68" cy="68" r="2" fill="currentColor"/><circle cx="60" cy="78" r="3" fill="currentColor"/><path d="M48 80l-18 2M48 84l-17 6M72 80l18 2M72 84l17 6"/>',
  // アイコン・図
  cards:
    '<rect x="26" y="24" width="44" height="64" rx="4" transform="rotate(-10 48 56)"/><rect x="50" y="32" width="44" height="64" rx="4" transform="rotate(8 72 64)"/><path d="M72 52c-6 6-10 9-10 13 0 3 3 5 6 4l-2 6h12l-2-6c3 1 6-1 6-4 0-4-4-7-10-13z" fill="currentColor" stroke="none" transform="rotate(8 72 64)"/>',
  notebook:
    '<rect x="28" y="16" width="64" height="88" rx="3"/><path d="M28 28h-6M28 44h-6M28 60h-6M28 76h-6M28 92h-6"/><path d="M42 34h36M42 46h36M42 58h20"/><rect x="42" y="68" width="36" height="24"/><path d="M54 68v24M66 68v24M42 80h36"/>',
  thread:
    '<circle cx="54" cy="54" r="26"/><path d="M32 42c14 4 30 18 36 34M30 58c14-2 30 4 42 14M42 30c4 14 2 34-8 46M60 28c-2 10 6 26 18 34"/><path d="M78 66c10 8 8 22 20 26s6 14 14 16"/>',
  sensor:
    '<path d="M60 14 98 34v44L60 98 22 78V34z"/><path d="M60 14v42M22 34l38 22 38-22"/><g fill="currentColor" stroke="none"><circle cx="60" cy="14" r="4"/><circle cx="22" cy="78" r="4"/><circle cx="98" cy="78" r="4"/><circle cx="60" cy="56" r="4"/></g><path d="M60 14l0 30M22 78l26-14M98 78 72 64" stroke-dasharray="3 4"/>',
  wave: '<path d="M14 60h6M26 48v24M36 36v48M46 52v16M56 26v68M66 40v40M76 50v20M86 34v52M96 54v12M106 60h4"/>',
  ranking:
    '<path d="M16 100h88"/><rect x="24" y="66" width="18" height="34"/><rect x="51" y="44" width="18" height="56"/><rect x="78" y="22" width="18" height="78"/><path d="M33 56 60 34 87 14"/><circle cx="33" cy="56" r="3" fill="currentColor"/><circle cx="60" cy="34" r="3" fill="currentColor"/><circle cx="87" cy="14" r="3" fill="currentColor"/>',
  swamp:
    '<ellipse cx="60" cy="88" rx="46" ry="12"/><ellipse cx="60" cy="88" rx="28" ry="7"/><path d="M60 82V48M60 60c-12 0-18-10-18-18 10 0 18 6 18 18zM60 52c10 0 16-8 16-16-9 0-16 6-16 16z"/>',
} as const;

export type PlaceholderKind = keyof typeof P;

/** 仮の図の SVG 文字列 */
export function placeholderSvg(kind: PlaceholderKind): string {
  return `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[kind]}</svg>`;
}
