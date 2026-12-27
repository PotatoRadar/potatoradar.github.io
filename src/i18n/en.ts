import type { LocaleContent } from './types';

export const en: LocaleContent = {
  meta: {
    title: 'PotatoRadar (海猴通鉴) — Live Stats Radar for World of Warships',
    description:
      'PotatoRadar: World of Warships live stats radar, match monitor, and replay analyzer. Single-file Windows portable app, free with public core source code, computed locally on your PC.',
    ogLocale: 'en_US',
    htmlLang: 'en',
  },
  brand: {
    name: 'PotatoRadar',
    secondary: '海猴通鉴',
  },
  nav: {
    features: 'Features',
    team: 'Team',
    github: 'GitHub',
    themeToggle: 'Toggle color theme',
    langLabel: 'Select language',
  },
  hero: {
    platform: 'Windows 10/11 64-bit',
    license: 'Free & Portable',
    latestBadge: 'Latest',
    checkVersion: 'Check version',
    checkingVersion: 'Checking…',
    retryVersion: 'Try again',
    title: 'Read the lobby in seconds. Compute everything locally.',
    subtitle:
      'PotatoRadar is a lightweight live stats radar and replay analyzer for World of Warships. No installer required—see both teams and matchmaking luck on load, track live win odds and focus targets in battle, and review replays automatically after every game.',
    primaryCta: 'Download for Windows',
    secondaryCta: 'Portable Archive (.zip)',
    sourceLink: 'Source & release notes',
    note: 'Single portable executable—please ensure World of Warships replay recording (enabled by default) is not turned off, as the app relies on it.',
    serversLabel: 'Servers',
    servers: 'Asia / NA / EU / CN / Lesta',
    frameTitle: 'Roster · Opening Forecast & Face-Off',
    screenshot: '/images/screenshots/roster.en.png',
    screenshotAlt: 'PotatoRadar roster screen showing opening win forecast, MM grade, and team face-off stats',
    screenshotCaption: 'Sample roster view (player names shown are fictional).',
  },
  features: {
    sectionEyebrow: 'Features',
    sectionTitle: 'The numbers that matter, without the clutter',
    sectionSubtitle:
      'Built to stay calm and legible across loading screens, mid-battle decisions, and post-match reviews.',
    showcases: [
      {
        eyebrow: 'In-Battle · Mini Overlay',
        title: 'Live win odds and focus targets that stay out of your way',
        description:
          'Two minutes into battle, the live model takes over—factoring in remaining ships, HP, points, and caps alongside dynamic damage goals. Switch to the compact dark translucent overlay with always-on-top click-through.',
        bullets: [
          'Crosshairs highlight the two priority enemy targets and the ally you cannot afford to lose',
          'Dynamic damage bar automatically shifts between even-odds and secure-win targets',
          'Key swing alerts and threat callouts flash briefly when momentum changes',
        ],
        image: '/images/screenshots/mini.en.png',
        imageAlt: 'PotatoRadar mini overlay mode showing compact translucent HUD, target lock, and live alerts',
        imageCaption: 'Mini overlay with lock-on-top and click-through for single- or dual-monitor setups.',
        frameTitle: 'Mini Overlay · Live HUD',
        darkCanvas: true,
      },
      {
        eyebrow: 'Post-Battle · Stats & Notebook',
        title: 'Automatic replay reviews and honest daily recaps',
        description:
          'Every finished match reads its replay automatically to lock in accurate damage, base XP, and swing moments. Track daily matchmaking luck across Random, Ranked, and Clan Battles, and tag recurring players in your local notebook.',
        bullets: [
          'Day-by-day strip compares matchmaking grade against actual wins, comebacks, and throws',
          'Splits Solo, Div2, and Div3 results alongside per-ship performance metrics',
          'Local player notebook floats reminder tags whenever you meet someone again',
        ],
        image: '/images/screenshots/stats.en.png',
        imageAlt: 'PotatoRadar stats page showing daily matchmaking luck, division splits, and per-ship results',
        imageCaption: 'Stats overview with Random, Ranked, and Clan tabs plus 30-day replay backfill.',
        frameTitle: 'Stats · Daily Recap',
        reverse: true,
      },
    ],
    highlights: [
      {
        index: '01',
        title: 'Local Computation',
        description: 'Ratings, matchmaking grades, live win odds, and replay reviews all run on your PC with zip backup export.',
      },
      {
        index: '02',
        title: 'Single-File Portable',
        description: 'Native Rust binary with zero installer overhead. Add a local data folder beside the exe for portable mode.',
      },
      {
        index: '03',
        title: 'Four Languages Built In',
        description: 'Full UI localization for Simplified Chinese, Traditional Chinese, English, and Japanese—with matching ship and map names.',
      },
      {
        index: '04',
        title: 'Free & Ad-Free',
        description: 'Free forever with no ads or paywalls. Core source code is publicly available, with signed and hash-verified updates.',
      },
    ],
  },
  team: {
    sectionEyebrow: 'Team',
    sectionTitle: 'A few words from PotatoRadar',
    sectionSubtitle:
      'Meet the team behind this app.',
    joinPrompt: 'Want to contribute or report an issue?',
    joinLink: 'Visit PotatoRadar on GitHub',
  },
  footer: {
    ctaTitle: 'Ready for your next battle?',
    ctaDesc: 'Portable single executable. Allow once if Windows SmartScreen prompts, and make sure World of Warships replay recording (enabled by default) is not turned off, as this app relies on it to work.',
    orgLink: 'PotatoRadar Org',
    repoLink: 'Source Repository',
    privacyLink: 'Privacy Policy',
    supportLabel: 'Sponsor Development',
    afdian: 'Afdian',
    bmac: 'Buy Me a Coffee',
    qqLabel: 'QQ Group',
    licenseNote: 'Core source code is licensed under GPL-3.0; win-rate prediction models and related prebuilt binaries are All Rights Reserved and excluded from GPL-3.0.',
    licenseExceptionLabel: 'LICENSE-EXCEPTION',
    disclaimer:
      'PotatoRadar is a community-developed project and is not affiliated with or endorsed by Wargaming.net / World of Warships or Lesta Games / Mir Korabley. Win odds are estimates only.',
  },
};
