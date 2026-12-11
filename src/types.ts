/**
 * サイトのデータの型。文章は src/data/ にあり、ここは形だけを決める。
 *
 * 文章の中で `**語**` と書くと強調（朱の下線）になる。使える場所は型のコメントに書く。
 */
import type { PlaceholderKind } from './lib/placeholders';

export type TimelineItem = {
  /** 左の列に出す時期 */
  time: string;
  title: string;
  note?: string;
  /** 現在も続いているもの。点が朱になる */
  now?: boolean;
};

export type ArtItem = {
  title: string;
  /** 見出しの横の小さな文字 */
  sub: string;
  body: string;
};

/**
 * コラージュの画像の加工。
 * - cutout：背景を抜いた画像（キャラクター、切り抜いた楽器）。白い縁取りのステッカー風
 * - duotone：写真を群青と生成りの二色にし、網点を重ねる
 * - mono：アイコンや図。墨紺の一色
 * - paper：スクリーンショットや透過した図。生成りの紙に色のまま貼る
 * - raw：背景を抜いた画像をそのまま置く。白い線画など、縁取りが邪魔なもの
 */
export type Treatment = 'cutout' | 'duotone' | 'mono' | 'paper' | 'raw';

/**
 * コラージュの一片。画像は assets/<file>.(svg|png|webp|jpg) を探し、無ければ placeholder の仮の図を出す。
 */
export type Piece = {
  /** assets/ からの相対パス（拡張子なし）。例 "works/aircontroller/motif" */
  file: string;
  placeholder: PlaceholderKind;
  alt: string;
  treat: Treatment;
};

export type WorkStatus = '公開中' | '開発中' | '構想';

/**
 * DESIGN.md §6.1。
 * 画像は assets/works/<id>/motif.* と shot-01.* 〜 shot-05.*。置けば自動で使われる。
 */
export type Work = {
  /** ファイル名にも使う。assets/works/<id>/ */
  id: string;
  name: string;
  /** 一覧の右に出す分類 */
  kind: string;
  period?: string;
  status?: WorkStatus;
  /** 1〜2 段落 */
  summary: string[];
  tags: string[];
  links?: { label: string; url: string }[];
  /**
   * モチーフ。キャラクターがあればキャラクター、無ければアイコン、それも無ければ一般的な画像を加工したもの。
   * 星座のボードと詳細の見出しに使う
   */
  motif: {
    type: 'character' | 'icon' | 'image';
    placeholder: PlaceholderKind;
    alt: string;
    /** 加工を変えるとき。既定はキャラクターが cutout、アイコンが mono、画像が duotone */
    treat?: Treatment;
  };
  /** 使用感がわかる画像。順に shot-01, shot-02 … のファイルに対応する。3〜5 枚 */
  shots?: { alt: string; caption?: string }[];
};

export type SkillGroup = { label: string; items: string };

export type PeopleItem = {
  title: string;
  where: string;
  /** `**語**` で強調できる。無ければ肩書きと場所だけを出す */
  body?: string;
};

export type PeopleColumn = { heading: string; items: PeopleItem[] };

export type ContactItem = {
  label: string;
  /** 表示する値。url が無い行は値が未定のものとして薄く出す */
  value: string;
  url?: string;
};
