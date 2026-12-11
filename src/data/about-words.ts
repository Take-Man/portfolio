/**
 * About の顔に散らす単語。向かって左の頭が芸術、右の頭が開発、口から下が対人。
 * 先にあるものほど大きく置かれる。足りないところは小さな字で繰り返して埋める。
 *
 * Works・Art・People・スキルから選んだもの。単語はこのあと本人と足していく。
 * 対人の「心理学」「マジック」「占い」「プレゼン」は本人の指定（2026-12-12）。
 */
export type Region = 'art' | 'dev' | 'people';

export const regionLabel: Record<Region, { ja: string; href: string }> = {
  art: { ja: '芸術', href: '#art' },
  dev: { ja: '開発', href: '#works' },
  people: { ja: '対人', href: '#people' },
};

export const aboutWords: Record<Region, string[]> = {
  art: [
    'Piano',
    'Bass',
    '作曲',
    '5弦ベース',
    'TouchDesigner',
    'DTM',
    'バンド',
    'GLSL',
    'p5.js',
    '空間音響',
    'VBAP',
    '空中像',
    'Media Art',
    'Creative Coding',
    '照明',
    '音響',
  ],
  dev: [
    'Python',
    'Swift',
    'TypeScript',
    'C/C++',
    'MediaPipe',
    'React',
    'Rust',
    'Cloudflare',
    'Unity',
    'Arduino',
    'PyTorch',
    'LangChain',
    'GraphRAG',
    'Neo4j',
    'FastAPI',
    'Supabase',
    'WebSocket',
    'Durable Objects',
    'Whisper',
    'Mozc',
    'OCR',
    'PageRank',
    'Vue',
    'Docker',
    'AWS',
    'SQL',
    'C#',
    'XIAO',
    '3D プリント',
    'macOS',
    'iOS',
  ],
  people: [
    '心理学',
    'プレゼン',
    'マジック',
    '占い',
    '指導',
    'メンター',
    '集団授業',
    '個別指導',
    '委員長',
    '折衝',
    '対話',
    '家庭教師',
    'DX 研修',
    '外務局長',
    '再建',
    'ステージ企画',
    'IT 教育',
    '受験指導',
    'チーム',
  ],
};
