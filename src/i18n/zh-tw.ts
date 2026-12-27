import type { LocaleContent } from './types';

export const zhTw: LocaleContent = {
  meta: {
    title: '海猴通鑑 · PotatoRadar —《戰艦世界》開局水表與即時勝率雷達',
    description:
      '海猴通鑑（PotatoRadar）：《戰艦世界》開局水表與即時勝率雷達。Windows 單檔免安裝，免費無廣告、主體原始碼公開，戰績、分房優劣、即時勝率與戰後覆盤皆於本機運算。',
    ogLocale: 'zh_TW',
    htmlLang: 'zh-TW',
  },
  brand: {
    name: '海猴通鑑',
    secondary: 'PotatoRadar',
  },
  nav: {
    features: '特性',
    team: '團隊',
    github: 'GitHub',
    themeToggle: '切換明暗主題',
    langLabel: '選擇語言',
  },
  hero: {
    platform: 'Windows 10/11 64 位元',
    license: '免費 · 免安裝',
    latestBadge: '最新版',
    checkVersion: '查看版本',
    checkingVersion: '查詢中…',
    retryVersion: '重新查詢',
    title: '進圖三秒看穿全場，勝率與覆盤都在本機算。',
    subtitle:
      '海猴通鑑是專為《戰艦世界》打造的輕量開局雷達與對局分析工具。單檔免安裝，進隨機戰自動呈現雙方水表與分房優劣，局中即時追蹤勝率走勢與集火目標，打完自動讀取錄影產生覆盤。',
    primaryCta: '下載 Windows 版',
    secondaryCta: '可攜壓縮檔 (.zip)',
    sourceLink: '查看原始碼與發行說明',
    note: '無需安裝，下載即用；請確保未關閉《戰艦世界》重播錄製功能（預設開啟），本應用依賴其運作。',
    serversLabel: '支援伺服器',
    servers: '亞服 / 美服 / 歐服 / 國服 / 萊服',
    frameTitle: '陣容 · 開局預判與中線對決',
    screenshot: '/images/screenshots/roster.png',
    screenshotAlt: '海猴通鑑陣容頁：左側顯示開局預判勝率與分房優劣，右側為兩隊玩家水表中線對決',
    screenshotCaption: '陣容頁範例（截圖中的玩家名稱為示範資料）。',
  },
  features: {
    sectionEyebrow: '特性',
    sectionTitle: '克制呈現每一局的關鍵資訊',
    sectionSubtitle:
      '沒有冗腫介面與多餘裝飾，把開局、局中、戰後最值得看的數據擺在清楚的位置。',
    showcases: [
      {
        eyebrow: '局中盯盤 · 小窗模式',
        title: '即時勝率與集火目標，不擋視野',
        description:
          '開打兩分鐘後切換為即時勝率模型，綜合剩餘艦艇數、血量、點數與佔點變化給出走勢與傷害目標。右上角可一鍵切換為深色半透明小窗，置頂並支援滑鼠穿透。',
        bullets: [
          '兩枚準星鎖定最該集火的敵艦，同時提示最不能沉沒的友艦',
          '動態輸出缺口與進度條（五五波 / 穩贏門檻自動切換）',
          '局勢轉折點與紅綠預警即時提醒，更新時以輕量閃爍提示',
        ],
        image: '/images/screenshots/mini.png',
        imageAlt: '海猴通鑑小窗模式：深色半透明整行色帶，鎖定集火目標並顯示即時預警',
        imageCaption: '小窗懸浮模式：支援鎖定置頂與滑鼠穿透，單螢幕玩家也能安心使用。',
        frameTitle: 'Mini Overlay · 即時浮窗',
        darkCanvas: true,
      },
      {
        eyebrow: '戰後覆盤 · 戰績與小本本',
        title: '打完自動讀錄影，看清每一天順不順',
        description:
          '對局結束後自動解析錄影，校正傷害與基礎經驗，給出單局評價與關鍵轉折覆盤；戰績頁按日彙整隨機、排位與公會戰，搭配個人小本本長期記錄常遇玩家。',
        bullets: [
          '按日呈現分房優劣與實際勝負對照，一眼分辨「翻盤」「翻車」與「預期勝場」',
          '拆解單野 / 雙排 / 三排與單艦表現，並沉澱長期畫像',
          '內建小本本標籤系統，下次同房自動在等級格浮出提醒',
        ],
        image: '/images/screenshots/stats.png',
        imageAlt: '海猴通鑑戰績頁：按日統計分房運氣、單雙三排與單艦表現',
        imageCaption: '戰績頁範例：支援按隨機 / 排位 / 公會戰分段查看並匯入近 30 天錄影。',
        frameTitle: '戰績統計 · 按日覆盤',
        reverse: true,
      },
    ],
    highlights: [
      {
        index: '01',
        title: '全部本機運算',
        description: '戰績評分、分房優劣、即時勝率與錄影覆盤皆於你的電腦完成，歷史資料可一鍵打包 zip 遷移。',
      },
      {
        index: '02',
        title: '單檔免安裝',
        description: '以 Rust 原生建置，直接執行 exe 或建立可攜 data 資料夾，預設 1060 寬亦支援窄螢幕與直式螢幕。',
      },
      {
        index: '03',
        title: '原生四語切換',
        description: '介面內建简体中文、繁體中文、English 與 日本語，艦名與地圖名同步跟隨切換。',
      },
      {
        index: '04',
        title: '免費無廣告',
        description: '永久免費、無廣告、無付費牆；主體原始碼公開可查，內建更新器自動驗證簽章與雜湊。',
      },
    ],
  },
  team: {
    sectionEyebrow: '團隊',
    sectionTitle: '來自 PotatoRadar 的幾句話',
    sectionSubtitle:
      '了解本應用的開發團隊',
    joinPrompt: '想一起改進海猴通鑑或回報問題？',
    joinLink: '前往 PotatoRadar GitHub',
  },
  footer: {
    ctaTitle: '準備好了嗎？下一場就試試看。',
    ctaDesc: '單檔綠色執行，首次如遇 SmartScreen 提示放行即可；請確保未關閉《戰艦世界》重播錄製功能（預設開啟），本應用需要依賴它運作。',
    orgLink: 'PotatoRadar 團隊',
    repoLink: '專案原始碼倉庫',
    privacyLink: '隱私政策',
    supportLabel: '贊助本應用的開發',
    afdian: '愛發電',
    bmac: 'Buy Me a Coffee',
    qqLabel: '交流 QQ 群',
    licenseNote: '主體原始碼依 GPL-3.0 授權開源；勝率預測模型及相關預編譯模組為保留所有權利（All Rights Reserved），不適用 GPL-3.0。',
    licenseExceptionLabel: 'LICENSE-EXCEPTION',
    disclaimer:
      '海猴通鑑為社群開發工具，與 Wargaming.net /《World of Warships》及 Lesta Games /《Mir Korabley》官方均無隸屬或背書關係。勝率僅供參考，祝武運昌隆。',
  },
};
