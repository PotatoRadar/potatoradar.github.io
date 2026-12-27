import type { LocaleContent } from './types';

export const ja: LocaleContent = {
  meta: {
    title: 'ポテトレーダー（海猴通鑑）· PotatoRadar — World of Warships 開戦レーダー',
    description:
      'ポテトレーダー（PotatoRadar）：『World of Warships』向けの開戦レーダー・リアルタイム勝率・リプレイ分析ツール。Windows 単一ファイルで導入不要、無料・本体ソース公開、計算はすべてローカルで完結。',
    ogLocale: 'ja_JP',
    htmlLang: 'ja',
  },
  brand: {
    name: 'ポテトレーダー',
    secondary: 'PotatoRadar',
  },
  nav: {
    features: '機能',
    team: 'チーム',
    github: 'GitHub',
    themeToggle: '明暗テーマ切替',
    langLabel: '言語を選択',
  },
  hero: {
    platform: 'Windows 10/11 64bit',
    license: '無料・導入不要',
    latestBadge: '最新版',
    checkVersion: 'バージョンを確認',
    checkingVersion: '確認中…',
    retryVersion: '再試行',
    title: '開戦数秒で戦局を把握。勝率も振り返りも手元のPCで。',
    subtitle:
      'ポテトレーダー（海猴通鑑）は、『World of Warships』向けの軽量開戦レーダー＆リプレイ振り返りツールです。インストール不要の単一ファイルで、ロード時に両軍の戦績とマッチ運を表示し、戦闘中はリアルタイム勝率と狙うべき艦を追跡します。',
    primaryCta: 'Windows 版をダウンロード',
    secondaryCta: 'ポータブル版 (.zip)',
    sourceLink: 'ソースコードとリリースノート',
    note: 'インストール不要・ダウンロードして即起動。『World of Warships』のリプレイ保存機能（既定でオン）をオフにしていないかご確認ください。本アプリはそれに依存して動作します。',
    serversLabel: '対応サーバー',
    servers: 'ASIA / NA / EU / CN / Lesta',
    frameTitle: '編成 · 開幕予測と中央対決',
    screenshot: '/images/screenshots/roster.ja.png',
    screenshotAlt: 'ポテトレーダー編成画面：左に開幕予測勝率とマッチ判定、右に両軍の戦績とPR対決',
    screenshotCaption: '編成画面のサンプル（プレイヤー名は架空のものです）。',
  },
  features: {
    sectionEyebrow: '機能',
    sectionTitle: '必要な情報だけを、静かで読みやすく。',
    sectionSubtitle:
      '装飾を抑えたシンプルな画面構成で、開戦前・戦闘中・戦後に本当に役立つ数値を整理して届けます。',
    showcases: [
      {
        eyebrow: '戦闘中 · ミニウィンドウ',
        title: '視界を妨げないリアルタイム勝率とフォーカス表示',
        description:
          '開戦2分後からリアルタイム勝率に切り替わり、残艦数・HP・ポイント・占領状況から推移と目安ダメージを算出します。右上から半透明のミニウィンドウへ切替でき、最前面固定とクリック透過にも対応。',
        bullets: [
          '最優先で狙いたい敵艦 2 隻と、落としてはいけない味方艦を照準で強調',
          '五分・優勢ラインに応じた動的ダメージ目標バーを表示',
          '戦局の転換点や警戒アラートを更新時に控えめに点滅通知',
        ],
        image: '/images/screenshots/mini.ja.png',
        imageAlt: 'ポテトレーダーのミニウィンドウ表示：半透明ダークHUDにフォーカス目標と警戒アラートを表示',
        imageCaption: 'ミニウィンドウ：最前面固定・マウス透過対応でシングルモニターでも快適です。',
        frameTitle: 'Mini Overlay · リアルタイム表示',
        darkCanvas: true,
      },
      {
        eyebrow: '戦後 · 戦績とメモ帳',
        title: 'リプレイ自動解析で、その日の流れを振り返る',
        description:
          '戦闘終了後にリプレイを自動で読み込み、正確な与ダメージと素 EXP から評価と転換点を算出。戦績ページではランダム・ランク・クラン戦を日別に集計し、メモ帳で再会したプレイヤーを確認できます。',
        bullets: [
          'マッチの有利不利と実際の勝敗を並べて表示し、逆転・逆転負けを一目で把握',
          'ソロ・2人/3人分隊別、艦艇別の成績をすっきりと整理',
          'ローカルのメモ帳タグが次回の遭遇時に Tier 欄へ自動表示',
        ],
        image: '/images/screenshots/stats.ja.png',
        imageAlt: 'ポテトレーダー戦績画面：日別のマッチ運、分隊別、艦艇別成績',
        imageCaption: '戦績画面のサンプル：過去 30 日分のリプレイ取り込みにも対応。',
        frameTitle: '戦績統計 · 日別振り返り',
        reverse: true,
      },
    ],
    highlights: [
      {
        index: '01',
        title: '完全ローカル計算',
        description: '戦績評価・マッチ判定・リアルタイム勝率・リプレイ解析まですべて手元の PC で計算。zip バックアップにも対応。',
      },
      {
        index: '02',
        title: '単一ファイル・導入不要',
        description: 'Rust 製のネイティブバイナリ。exe の隣に data フォルダを作ればポータブル運用できます。',
      },
      {
        index: '03',
        title: '4 言語ネイティブ対応',
        description: '简体中文・繁體中文・English・日本語を内蔵。艦名やマップ名もあわせて切り替わります。',
      },
      {
        index: '04',
        title: '無料・広告なし',
        description: '広告や課金要素は一切なし。本体ソースコードは公開されており、署名とハッシュ検証付きの自動更新に対応。',
      },
    ],
  },
  team: {
    sectionEyebrow: 'チーム',
    sectionTitle: 'PotatoRadar からのひとこと',
    sectionSubtitle:
      '本アプリの開発チームをご紹介します',
    joinPrompt: '改善提案や不具合報告はこちらから。',
    joinLink: 'PotatoRadar の GitHub へ',
  },
  footer: {
    ctaTitle: '次の戦闘で試してみませんか？',
    ctaDesc: '単一ファイルでそのまま起動できます。初回の SmartScreen 警告は許可し、『World of Warships』のリプレイ保存機能（既定でオン）がオフになっていないことをご確認ください。本アプリはそれに依存して動作します。',
    orgLink: 'PotatoRadar チーム',
    repoLink: 'ソースコード',
    privacyLink: 'プライバシーポリシー',
    supportLabel: '開発を支援する',
    afdian: 'Afdian',
    bmac: 'Buy Me a Coffee',
    qqLabel: 'QQ グループ',
    licenseNote: '本体ソースコードは GPL-3.0 の下で公開されています。勝率予測モデルおよび関連する事前ビルド済みモジュールは All Rights Reserved であり、GPL-3.0 の対象外です。',
    licenseExceptionLabel: 'LICENSE-EXCEPTION',
    disclaimer:
      'ポテトレーダーはコミュニティ開発のツールであり、Wargaming.net / World of Warships および Lesta Games / Mir Korabley 公式とは一切関係ありません。勝率はあくまで目安です。',
  },
};
