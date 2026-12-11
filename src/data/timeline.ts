/**
 * About の年表（DESIGN.md §7.2）。上から順に出す。
 */
import type { TimelineItem } from '../types';

export const timeline: TimelineItem[] = [
  { time: '4歳', title: 'ピアノを始める', note: '市のジュニアコンクールで小学1・2年と2年連続金賞' },
  { time: '幼少期', title: 'ロボコンに挑戦', note: '小学生のころは千葉工業大学の研究室に通い、C/C++ に触れる' },
  { time: '中学・高校', title: '開成中学校・高等学校', note: '旅行委員会委員長、生徒会外務局長。ゲームと Web サイトを作り続ける' },
  { time: '在学中', title: '東京大学 工学部', note: '統計、数値解析、線形代数、情報処理を中心に幅広く履修', now: true },
  { time: '2023.05 —', title: '臨海セミナー — 大学受験塾講師', note: '集団授業を担当', now: true },
  { time: '2023.06 —', title: '家庭教師', note: 'のべ4名。集客から指導計画、進捗管理まで自分で設計', now: true },
  { time: '2025.05 —', title: 'イタリアンレストラン（西麻布） — ホールスタッフ', now: true },
  { time: '2025.07 —', title: 'Life is Tech — IT Mentor & DX Trainer', note: '350名以上にアプリ開発と DB 設計を指導', now: true },
  { time: '2026.02 —', title: '松尾研究所 — AI Consultant & Engineer', note: '独自のナレッジランキングで15人チームの開発速度を2倍に', now: true },
  { time: '2026.07 —', title: 'エクサウィザーズ — 長期インターン', note: '新規事業案をゼロから提案', now: true },
];
