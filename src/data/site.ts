/**
 * 名前、紹介文、各セクションのリード文と短い説明。
 */
import type { ContactItem } from '../types';

export const site = {
  title: 'Takeru Uno — Portfolio',
  nameEn: { first: 'Takeru', last: 'Uno' },
  nameJa: '宇野 豪',
  pillars: ['芸術', '開発', '対人'],
  /** DESIGN.md §7.1 */
  intro: '東京大学 工学部。芸術・開発・対人の三つを軸に、音を鳴らし、ものを作り、人と向き合う。',
  place: 'Tokyo, Japan',
  copyright: '© 2026 Takeru Uno',
};

/** About の紹介文は使わない（2026-12-12）。年表と顔の肖像だけを出す */
/** Hero の一文。一行ずつ出す。`**語**` は朱の下線 */
export const hero = {
  lead: ['東京大学 工学部', '芸術・開発・対人の三つを軸に、**音を鳴らし**、**ものを作り**、**人と向き合う**。'],
};


export const art = {
  /** 見出しの横に置く言葉。§2 の文末のルールは引用には当てはめない */
  quote: {
    /** 一行ずつ出す */
    text: ['音楽がなければ、', '人生は誤りだろう。'],
    original: 'Ohne Musik wäre das Leben ein Irrtum.',
    by: 'フリードリヒ・ニーチェ『偶像の黄昏』（1889）',
  },
  collageLabel: '弾く楽器と、作曲に使う道具',
};

export const works = {
  sub: '作ったもの、作っているもの。開いて詳細を見る。',
  boardLabel: '作品のモチーフを一本の糸で結んだボード',
  galleryPrev: '前の画像',
  galleryNext: '次の画像',
};

export const people = {
  /** 一行ずつ出す（中高・大学・仕事） */
  lead: [
    '中高では、引き継ぎの乏しい委員会や生徒会を立て直し、次の代へ渡した。',
    '大学では教える側に回り、集団授業、個別指導、IT 教育で人と向き合っている。',
    '仕事では、AI の開発、IT 教育、飲食の現場で、チームの一員として働いている。',
  ],
};

/** DESIGN.md §7.5 */
export const contact: ContactItem[] = [
  { label: 'GitHub', value: 'github.com/Take-Man', url: 'https://github.com/Take-Man' },
  { label: 'E-mail', value: 'takeru.uno0709@gmail.com', url: 'mailto:takeru.uno0709@gmail.com' },
];
