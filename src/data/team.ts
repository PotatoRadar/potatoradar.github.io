import type { Locale } from '../i18n/types';

export interface TeamMember {
  id: string;
  name: string;
  handle: string;
  githubUrl: string;
  avatarUrl: string;
  role: Record<Locale, string>;
  note: Record<Locale, string>;
}

/**
 * 团队成员与寄语配置 / Team Members & Messages
 *
 * 新增或修改成员时，只需编辑下方 `TEAM_MEMBERS` 数组：
 * - `name`: 页面显示的昵称
 * - `handle`: GitHub 用户名（不带 @）
 * - `githubUrl`: GitHub 个人主页链接
 * - `avatarUrl`: 头像地址（可直接使用 `https://github.com/<handle>.png?size=160`）
 * - `role`: 四个语种下的分工描述
 * - `note`: 四个语种下的个人寄语（以下当前内容为可替换的示例寄语）
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'simohara',
    name: 'Simohara',
    handle: 'Simohara',
    githubUrl: 'https://github.com/Simohara',
    avatarUrl: 'https://github.com/Simohara.png?size=160',
    role: {
      'zh-cn': '发起人 · 核心开发',
      'zh-tw': '發起人 · 核心開發',
      en: 'Creator · Core Dev',
      ja: '発起人・コア開発',
    },
    // Starter note — replace with Simohara's own message when ready.
    note: {
      'zh-cn': '起初只是想把顺手、不转圈的开局水表重写出来。能帮你在进图时少一分盲猜、多一分从容，这个工具就没白做。',
      'zh-tw': '起初只是想把順手、不轉圈的開局水表重寫出來。能幫你在進圖時少一分盲猜、多一分從容，這個工具就沒白做。',
      en: 'It started as an effort to build a fast, local match radar that just works. If it brings a little more clarity to your battles, it has done its job.',
      ja: '最初は待ち時間のない快適な開戦レーダーを作り直しただけでした。少しでも試合の見通しが良くなるなら、作った甲斐があります。',
    },
  },
  {
    id: 'vulpesstella',
    name: 'VulpesStella',
    handle: 'VulpesStella',
    githubUrl: 'https://github.com/VulpesStella',
    avatarUrl: 'https://github.com/VulpesStella.png?size=160',
    role: {
      'zh-cn': 'PotatoRadar 成员 · 贡献者',
      'zh-tw': 'PotatoRadar 成員 · 貢獻者',
      en: 'PotatoRadar Member · Contributor',
      ja: 'PotatoRadar メンバー・貢献者',
    },
    // Starter note — replace with VulpesStella's own message when ready.
    note: {
      'zh-cn': '好工具应该克制、透明，也不给玩家添乱。愿每一位舰长都能在海面上看清局势，打完还能复盘出一点乐趣。',
      'zh-tw': '好工具應該克制、透明，也不給玩家添亂。願每一位艦長都能在海面上看清局勢，打完還能覆盤出一點樂趣。',
      en: 'Good tools stay quiet, transparent, and out of your way. Wishing every captain clear reads in battle and useful takeaways after.',
      ja: '良いツールは控えめで透明であり、プレイの邪魔をしないものだと思います。すべての艦長が海上で冷静に戦局を読めますように。',
    },
  },
  {
    id: 'murasame1151',
    name: 'Murasame1151',
    handle: 'Murasame1151',
    githubUrl: 'https://github.com/Murasame1151',
    avatarUrl: 'https://github.com/Murasame1151.png?size=160',
    role: {
      'zh-cn': '项目贡献者',
      'zh-tw': '專案貢獻者',
      en: 'Project Contributor',
      ja: 'コントリビューター',
    },
    // Starter note — replace with Murasame1151's own message when ready.
    note: {
      'zh-cn': '数据只是参考，打得开心最重要。欢迎大家一起提建议、报问题，把海猴通鉴慢慢打磨得更好用。',
      'zh-tw': '數據只是參考，打得開心最重要。歡迎大家一起提建議、回報問題，把海猴通鑑慢慢打磨得更好用。',
      en: 'Stats are only a guide—enjoying the match matters most. Feedback and bug reports are always welcome as we keep refining PotatoRadar.',
      ja: '数値はあくまで目安、楽しく遊ぶことが一番です。不具合報告やアイデアも歓迎します。これからも少しずつ磨いていきます。',
    },
  },
  {
    id: 'gennyu',
    name: 'Gennyu',
    handle: 'Tsurumi2778',
    githubUrl: 'https://github.com/Tsurumi2778',
    avatarUrl: 'https://github.com/Tsurumi2778.png?size=160',
    role: {
      'zh-cn': '开发者 · 战局分析与开发',
      'zh-tw': '開發者 · 戰局分析與開發',
      en: 'Developer · Battle Analysis',
      ja: '開発者・戦局分析＆開発',
    },
    note: {
      'zh-cn': '平时什么硬核玩意儿都爱折腾一点，业余打音游、剪音 MAD，对研究“复杂局势怎么演变成输赢”格外上头，于是顺理成章参与了海猴通鉴的战局分析算法和开发。希望这个小工具能帮你在海面上多一分底气。',
      'zh-tw': '平時什麼硬核玩意兒都愛折騰一點，業餘打音遊、剪音 MAD，對研究「複雜局勢怎麼演變成輸贏」格外上頭，於是順理成章參與了海猴通鑑的戰局分析演算法和開發。希望這個小工具能幫你在海面上多一分底氣。',
      en: "An all-around tinkerer who plays rhythm games, edits YTPMVs, and can't resist figuring out how chaotic systems unfold into wins or losses—which naturally led to working on PotatoRadar's battle-analysis algorithms and code. Hope this little tool gives you an extra edge at sea.",
      ja: '普段から技術系のあれこれをいじるのが好きで、趣味は音ゲーと音MAD制作。「複雑な戦局がどう勝敗に転ぶか」を掘るのにハマり、自然と戦局分析アルゴリズムと開発に参加しました。海の上での心強い味方になれば嬉しいです。',
    },
  },
];
