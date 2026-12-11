/**
 * Art（DESIGN.md §7.3）。四項目と、楽器のコラージュ。
 *
 * 楽器の画像は assets/art/<名前>.(png|webp|jpg) に置く。背景を抜いた PNG なら cutout、写真なら duotone にする。
 * いまの6点は本人から受け取った線画を、外形で切り抜いたもの。
 */
import type { ArtItem, Piece } from '../types';

export const artItems: ArtItem[] = [
  { title: 'Piano', sub: '4歳から', body: '4歳で始め、市のジュニアコンクールで小学1・2年と2年連続の金賞。' },
  { title: 'Bass', sub: 'いまのメイン', body: 'バンドで5弦ベースを担当。Life is Tech のキャンプではバンド企画のベーシストも務めた。' },
  { title: 'Composition', sub: '作曲', body: '曲を作る。Life is Tech では DTM コースのメンターとして、中高生の制作にも付き添う。' },
  {
    title: 'Media / Art',
    sub: '関心',
    body: 'TouchDesigner・GLSL・p5.js でのクリエイティブコーディング。空中像と空間音響（VBAP）を統合する研究提案。技術と感覚体験が交わるところ。',
  },
];

/** 楽器のコラージュ。label はコラージュの小さな札 */
export const instruments: (Piece & { label: string })[] = [
  { label: 'Piano', file: 'art/piano', placeholder: 'piano', alt: 'グランドピアノの線画', treat: 'cutout' },
  { label: 'Bass', file: 'art/bass', placeholder: 'bass', alt: 'エレキベースの線画', treat: 'cutout' },
  { label: 'Guitar', file: 'art/guitar', placeholder: 'guitar', alt: 'エレキギター', treat: 'cutout' },
  { label: 'Drums', file: 'art/drums', placeholder: 'drums', alt: 'ドラムセットの線画', treat: 'cutout' },
  { label: 'SM58', file: 'art/sm58', placeholder: 'sm58', alt: 'ダイナミックマイクの線画', treat: 'cutout' },
  { label: 'PC', file: 'art/pc', placeholder: 'pc', alt: 'ノートパソコンの線画', treat: 'cutout' },
];
