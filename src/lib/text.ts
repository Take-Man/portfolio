/** データの文章を HTML にする小さな変換。入力は src/data の自作テキストに限る */

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** `**語**` → <em>語</em> */
export const emphasis = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, '<em>$1</em>');

/** `*語*` → <i>語</i> */
export const accent = (s: string) => esc(s).replace(/\*(.+?)\*/g, '<i>$1</i>');
