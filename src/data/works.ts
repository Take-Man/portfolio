/**
 * Works の作品（DESIGN.md §6）。上から順に一覧とボードに並ぶ。
 *
 * 画像は assets/works/<id>/motif.* と shot-01.* 〜 shot-05.* に置く。置くまでは仮の図が出る。
 */
import type { Work } from '../types';

export const works: Work[] = [
  {
    id: 'aircontroller',
    name: 'AirController',
    kind: 'macOS App / Computer Vision',
    status: '公開中',
    summary: [
      'Web カメラに映る手のジェスチャーで macOS を操作するアプリ。カーソル移動、ピンチでのクリックとドラッグ、ピースでのスクロールや戻る・進む、ズーム、デスクトップの移動まで。',
      'MediaPipe の手の推論と One Euro Filter、フレーム時刻だけで動く状態機械。校正、設定画面、チュートリアルを備え、Developer ID の署名と Apple の公証を通した .dmg で配布。',
    ],
    tags: ['Python', 'MediaPipe', 'AVFoundation', 'CGEvent', 'WKWebView'],
    links: [
      { label: '紹介ページ', url: 'https://aircontroller-lp.take-man.workers.dev/' },
      { label: 'GitHub', url: 'https://github.com/Take-Man/AirController' },
    ],
    motif: { type: 'character', placeholder: 'monkey', alt: 'AirController のサルの手品師' },
    shots: [
      { alt: '人差し指を立てた手の骨格', caption: '人差し指でカーソル' },
      { alt: '手の甲を向けて指を伸ばす手の骨格', caption: '指を伸ばしてズーム' },
      { alt: '操作の一覧と、カーソル移動の手の骨格', caption: '置き換える操作の一覧' },
      { alt: '使う手とジェスチャーの設定、操作範囲の測定', caption: '設定と、自分の手への合わせ込み' },
    ],
  },
  {
    id: 'torquecontroller',
    name: 'TorqueController',
    kind: 'macOS App / Input',
    status: '公開中',
    summary: [
      'トラックパッドだけでキーボード操作を完結させる、Mac 専用のスクリーンキーボード。日本語のフリック入力と、同心円で候補を選ぶかな漢字変換を持つ。',
      '辞書は Mozc のオープンソース辞書から作成。修飾キー付きのクリック、ショートカットの登録、パネルごとの不透明度と倍率の設定。Developer ID の署名と Apple の公証を通した .dmg で配布。',
    ],
    tags: ['Swift', 'Accessibility API', 'Mozc'],
    links: [
      { label: '紹介ページ', url: 'https://torquecontroller-lp.take-man.workers.dev/' },
      { label: 'GitHub', url: 'https://github.com/Take-Man/TorqueController' },
    ],
    motif: { type: 'character', placeholder: 'mouse', alt: '矢印を持つ、TorqueController のネズミ' },
    shots: [
      { alt: 'QWERTY・コンパクト・フリックの三つのパネル', caption: '三つのパネル' },
      { alt: 'テキストエディットの上のコンパクトとフリック。入力欄に読みが出ている', caption: 'フリックで日本語を打つ' },
      { alt: 'ログインのパスワード欄で QWERTY が出ている', caption: 'パスワード欄では QWERTY' },
      { alt: 'メモ欄とフリック入力のパネル', caption: 'フリック入力' },
      { alt: '日本語・パスワード・ショートカットなど、場面ごとのパネルの組み合わせ', caption: '場面ごとに変わるパネル' },
    ],
  },
  {
    id: 'cardparking',
    name: 'CardParking',
    kind: 'Web Platform',
    status: '公開中',
    summary: [
      'オンラインで、対面と同じ感覚でトランプに触れて遊べる「卓」。ルールを強制せず、カードの移動・めくり・シャッフル・配りと、人ごとの見え方だけを扱う。',
      'ゲームは宣言的な設定データとして作成・公開でき、自作のゲーム「GASP」も遊べる。卓ごとに 1 つの Durable Object が操作を到着順に裁定し、イベント列で状態を残す。',
    ],
    tags: ['TypeScript', 'React', 'Cloudflare Workers', 'Durable Objects', 'WebSocket'],
    links: [
      { label: '遊ぶ', url: 'https://cardparking.take-man.workers.dev' },
      { label: 'GitHub', url: 'https://github.com/Take-Man/CardParking' },
    ],
    motif: { type: 'character', placeholder: 'cards', alt: 'テーブルに手をつく、CardParking の道化師' },
    shots: [
      { alt: '卓の画面と、相手の画面の見え方', caption: '卓の様子' },
      { alt: 'トップページ。ゲームと人数を選んで卓を作る', caption: '卓を作る' },
      { alt: '公式のゲーム 7 種のカード', caption: '公式のゲーム' },
    ],
  },
  {
    id: 'gyakudame',
    name: 'Gyakudame-Note',
    kind: 'Web App / Game Tool',
    status: '公開中',
    summary: [
      'ポケモンチャンピオンズ（シングル）の対戦中に別端末で使う道具。選出予想、ダメージ計算、素早さ比較、相手の型を絞り込む逆算ダメージ計算。',
      'ゲームのパーティ確認画面のスクリーンショットから 6 体を取り込める。ローカル版と、Vercel と Supabase で動くログイン付きのサービス版。',
    ],
    tags: ['Python', 'Vercel', 'Supabase', 'OCR'],
    links: [{ label: '使う', url: 'https://gyakudame-note.vercel.app/' }],
    motif: { type: 'icon', placeholder: 'notebook', alt: 'ギャクダメノートのロゴ（稲妻）', treat: 'cutout' },
    shots: [
      { alt: 'サービスのトップページ', caption: '紹介ページ' },
      { alt: 'スクリーンショット 2 枚から 6 体を読み取る画面', caption: 'パーティの取り込み' },
      { alt: 'おすすめの選出と、相手ごとの対応', caption: '選出予想' },
      { alt: '受けたダメージを記録する画面', caption: '逆算ダメージ計算' },
    ],
  },
  {
    id: 'ariadonet',
    name: 'AriadoNet',
    kind: 'Browser / Knowledge Graph',
    summary: [
      'インターネットをナレッジグラフとして可視化し、ネットサーフィンを没入する「潜行」に変えるブラウザ。名前はアリアドネの糸から。',
      '版ごとにモチーフを変える。Wiki 版「Into the Deep」は深海、Discogs 版「Through the Range」は山脈（Range は音域の意味も持つ）。YouTube 版「Among the Stars」は宇宙、汎用版「Across the Web」は蜘蛛の巣で、さまよった軌跡が一本の糸として残る。',
    ],
    tags: ['Knowledge Graph', 'Visualization', 'Browser'],
    motif: { type: 'character', placeholder: 'thread', alt: '手から赤い糸を垂らす、羊の角をもつ AriadoNet の女性' },
    // 画面は Discogs のデータ（アーティストの写真を含む）
    shots: [
      { alt: 'アーティストを中心に、作品と関係者が球面に並ぶ画面', caption: 'Through the Range（Discogs 版）' },
      { alt: 'アーティストと作品の点が、等高線の地図の上に散らばる画面', caption: 'Through the Range：集めた作品とアーティストの地図' },
      { alt: 'AriadoNet のロゴ。Through the Range', caption: 'ロゴ' },
    ],
  },
  {
    id: 'ir-tracking',
    name: '3D-IR-Tracking',
    kind: 'Hardware / Sensing',
    period: '2025.12 — 2026.02',
    summary: [
      '赤外線距離センサ 4 基で物体の 3 次元位置を推定し、Unity 上に軌跡をリアルタイムに描くシステム。授業の 3 名のグループ制作で、水槽の魚の行動を記録する道具として提案した。',
      '立方体のフレームの頂点 4 か所にセンサを置き、マイコンで測った電圧を距離に直して Unity へ送った。各センサの推定点を重心で統合し、急な変化の除外と平滑化をかけた。',
    ],
    tags: ['Arduino', 'Unity', 'C#', 'Sensor Fusion'],
    links: [{ label: 'グループの記録', url: 'https://scrapbox.io/ninshiki-b-2025/Group6' }],
    motif: { type: 'image', placeholder: 'sensor', alt: '赤外線距離センサ（ケーブル付き）', treat: 'cutout' },
    shots: [
      { alt: '床に置いた、金属の棒で組んだ立方体のフレーム', caption: '装置' },
      { alt: '立方体の 4 頂点のセンサから推定点を結び、重心を求める図', caption: 'センサ配置と重心推定' },
      { alt: '一辺 52 cm の立方体の 4 頂点から中心へ測距する模式図', caption: '4 頂点から中心へ測る' },
      { alt: 'センサから軌跡の表示までの処理の流れ', caption: 'システム構成（技術資料より）' },
    ],
  },
  {
    id: 'voxlog',
    name: 'Voxlog',
    kind: 'iOS App',
    status: '開発中',
    summary: [
      'ローカルファーストの音声メモアプリ。Whisper による文字起こし、録音時の天気の記録、4 状態の同期とバッチアップロード。',
    ],
    tags: ['Swift', 'Whisper', 'Open-Meteo', 'Supabase'],
    motif: { type: 'icon', placeholder: 'wave', alt: 'Voxlog のアプリのアイコン（横顔と音声の波形）', treat: 'cutout' },
  },
  {
    id: 'knowledge-ranking',
    name: 'Knowledge Ranking',
    kind: 'Algorithm / 松尾研究所',
    summary: [
      'PageRank を着想源に、文書の新しさ・閲覧数・時間減衰したコメント活動を重み付けして統合する優先度付け。',
      '15 人チームの開発速度が 1.5 → 3.0 stories/sprint に。',
    ],
    tags: ['Ranking', 'Python', 'Workflow'],
    motif: { type: 'image', placeholder: 'ranking', alt: '色の点を線で結んだナレッジグラフの図', treat: 'paper' },
  },
  {
    id: 'swampbaby',
    name: 'SwampBaby',
    kind: 'Concept',
    status: '構想',
    summary: [
      '脳の仕組みを手がかりに、自分に似た考え方をする対話の存在を「育てる」構想。再帰的な振り返りと、半減期をもつ記憶のライフサイクルで、具体が抽象へ統合されていく仕組みを実験した。',
    ],
    tags: ['Cognitive Architecture', 'LLM', 'Memory'],
    motif: { type: 'character', placeholder: 'swamp', alt: '沼から顔を出す、とげのある緑の生き物（SwampBaby）' },
  },
];
