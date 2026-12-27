import type { Locale } from '../i18n';

export interface PrivacySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface PrivacyDoc {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  updatedLabel: string;
  updatedDate: string;
  backHome: string;
  summary: string;
  sections: PrivacySection[];
  contactLabel: string;
  contactAction: string;
}

const ZH_CN: PrivacyDoc = {
  metaTitle: '隐私政策 · 海猴通鉴 PotatoRadar',
  metaDescription:
    '海猴通鉴（PotatoRadar）隐私政策：详细说明本机数据存储、公开战绩接口查询、微软商店版只查不传机制、可选匿名统计、用户主动反馈与数据删除方式。',
  eyebrow: '隐私与合规',
  title: '隐私政策',
  updatedLabel: '生效 / 更新日期',
  updatedDate: '2026-12-27',
  backHome: '返回首页',
  summary:
    '海猴通鉴（PotatoRadar）是一款免费的《战舰世界》第三方战绩统计与对局分析工具。本程序不要求账号登录，不读取或修改游戏进程内存，不收集游戏账号密码、支付信息、聊天正文或与功能无关的个人文件，也不出售或用于广告画像。',
  sections: [
    {
      heading: '一、仅保留在您本机的数据',
      paragraphs: [
        '对局录像解析、近期战绩统计、个人修正计算、小本本（notes.json）、界面布局（layout.json）及偏好设置默认仅保存在您的本地设备中：',
      ],
      bullets: [
        'Microsoft Store（MSIX）版本：保存于 Windows 为本程序分配的独立应用数据目录（%LOCALAPPDATA%\\potato-radar-store\\），卸载商店版时随系统容器一并清理。',
        '独立桌面版：保存于 %LOCALAPPDATA%\\potato-radar\\ 或可执行文件旁的 data\\ 便携目录。',
      ],
    },
    {
      heading: '二、直连官方与第三方公开战绩接口',
      paragraphs: [
        '为展示对局阵容水表与舰船基准数据，客户端会直接向以下公开服务发起只读请求（均无需您提供账号凭据）：',
      ],
      bullets: [
        'Wargaming 与 Lesta 官方公开接口（Vortex 与 Public API）：按玩家游戏账号编号或昵称查询公开战绩与人品值。',
        'ShipTool 与 wows-numbers：启动时获取公开的舰船强弱与期望值基准表。',
        'Yuyuko 近 7 天公开接口（可选、默认不主动批查）：仅在您打开「近 7 天战绩」开关且手动点开某位玩家详情时，向公开接口查询其近 7 天战绩，不使用任何私有 Token。',
      ],
    },
    {
      heading: '三、作者共享缓存服务器（区分商店版与独立版）',
      paragraphs: [
        '首次启动时，程序会弹窗征求您的选择；在您点击「确定」前，不会向作者服务器发送任何请求，之后可随时在「设置」中一键关闭。',
      ],
      bullets: [
        'Microsoft Store（MSIX）版本 — 严格「只查不传」：默认开启「服务器代查」且在代码层锁死仅允许查询白名单接口（challenge / hello / lookup / urgent / beat）。开局时仅发送游戏区服、当前对局玩家的公开游戏账号编号（无编号时发游戏昵称）及哪一位是您本人，以从共享缓存读取现成战绩或由服务器代查；商店版绝不上传玩家战绩、7 天战绩、核验结果、对局特征包或录像文件。',
        '独立桌面版：在「收集对局信息帮助进行改进」及对应模式开关均勾选时，除共享缓存查询与紧急代查外，可在对局结束后加密上传去除了原始录像的对局特征数据用于模型研究；本人驾驶测试船的对局会自动跳过，未勾选任何模式时同样只查不传。',
      ],
    },
    {
      heading: '四、可选匿名在线统计',
      paragraphs: [
        '用于估算同时使用本工具的玩家规模，在您未于首次弹窗点确定前不会触发，且可在「设置」中随时关闭：',
      ],
      bullets: [
        'Microsoft Store（MSIX）版本默认不勾选「匿名统计」；即使手动勾选，也仅包含（1）每台电脑上每个游戏账号首次运行时请求一次 GitHub 计数小文件，（2）程序运行期间每小时上报一次「在用状态、程序版本号、界面显示语言」。不发送玩家昵称、游戏账号、区服或任何战绩。',
        '独立桌面版同时开启「收集对局信息帮助进行改进」时，每小时心跳会附带所在游戏区服。',
      ],
    },
    {
      heading: '五、加速站代理节点',
      paragraphs: [
        '当您位于 GitHub 直连较慢的网络环境并由客户端通过公开镜像加速节点拉取服务器地址列表、公告配图或计数小文件时，相应的镜像服务器会按标准 HTTPS 协议看到您的访问 IP 与请求路径；上述请求不包含您的游戏战绩或本地记录。',
      ],
    },
    {
      heading: '六、用户主动提交的反馈与诊断信息',
      paragraphs: [
        '仅在您手动点击「帮助 → 反馈 ›」并确认发送时（且需已确认首次启动弹窗），程序才会加密上传您填写的反馈内容、运行日志（已脱敏 Windows 系统用户名）、当前设置、程序/系统版本以及您当前的游戏账号与区服，用于定位故障与回复问题。',
      ],
    },
    {
      heading: '七、其他玩家标识与游戏目录权限说明',
      paragraphs: [
        '程序所展示及在代查时传递的第三方玩家信息，仅限游戏官方公开战绩系统内已公开的游戏账号编号与游戏昵称（以及内置的公开榜单高分账号编号），不涉及任何现实身份信息（PII），亦不用于商业画像、广告推送或数据交易。',
        '关于游戏目录访问：Microsoft Store（MSIX）版本对游戏安装目录严格保持只读，绝不自动写入、修改或删除游戏目录内的任何文件（仅在您主动点击「打开插件文件夹」时将只读好友插件导出到商店版私有数据目录供您自行决定是否复制）。',
      ],
    },
    {
      heading: '八、数据控制、删除与联系方式',
      paragraphs: [
        '您可以在「设置」中随时关闭「服务器代查」「匿名统计」或「近 7 天战绩」，关闭后程序仍可完全基于本机录像与公开官方接口工作；通过 Windows「设置 → 应用」卸载商店版（或删除独立版数据目录）即可清除全部本地数据。',
        '如对数据处理有任何疑问，或需申请查询、更正、删除反馈或相关记录，请通过 GitHub Issues 联系开发者：',
      ],
    },
  ],
  contactLabel: '隐私咨询与删除申请入口',
  contactAction: '前往 GitHub Issues 提交请求 ›',
};

const ZH_TW: PrivacyDoc = {
  metaTitle: '隱私政策 · 海猴通鑑 PotatoRadar',
  metaDescription:
    '海猴通鑑（PotatoRadar）隱私政策：說明本機資料存放、公開戰績介面查詢、Microsoft Store 版唯查不傳機制、可選匿名統計、主動回饋與資料刪除方式。',
  eyebrow: '隱私與合規',
  title: '隱私政策',
  updatedLabel: '生效 / 更新日期',
  updatedDate: '2026-12-27',
  backHome: '返回首頁',
  summary:
    '海猴通鑑（PotatoRadar）是一款免費的《戰艦世界》第三方戰績統計與對局分析工具。本程式不要求帳號登入，不讀取或修改遊戲行程記憶體，不收集遊戲帳號密碼、付款資訊、聊天正文或與功能無關的個人檔案，也不會出售資料或用於廣告畫像。',
  sections: [
    {
      heading: '一、僅保留在您本機的資料',
      paragraphs: [
        '對局重播解析、近期戰績統計、個人修正計算、小本本（notes.json）、介面版面（layout.json）及偏好設定預設僅儲存在您的本機裝置中：',
      ],
      bullets: [
        'Microsoft Store（MSIX）版本：儲存於 Windows 為本程式分配的獨立應用資料目錄（%LOCALAPPDATA%\\potato-radar-store\\），解除安裝商店版時會隨系統容器一併清除。',
        '獨立桌面版：儲存於 %LOCALAPPDATA%\\potato-radar\\ 或執行檔旁的 data\\ 可攜目錄。',
      ],
    },
    {
      heading: '二、直連官方與第三方公開戰績介面',
      paragraphs: [
        '為顯示對局陣容水表與艦船基準資料，用戶端會直接向以下公開服務發起唯讀請求（均無須提供帳號憑據）：',
      ],
      bullets: [
        'Wargaming 與 Lesta 官方公開介面（Vortex 與 Public API）：依玩家遊戲帳號編號或暱稱查詢公開戰績與人品值。',
        'ShipTool 與 wows-numbers：啟動時取得公開的艦船強弱與期望值基準表。',
        'Yuyuko 近 7 天公開介面（可選、預設不主動批查）：僅在您開啟「近 7 天戰績」開關且手動點開某位玩家詳情時，向公開介面查詢其近 7 天戰績，不使用任何私有 Token。',
      ],
    },
    {
      heading: '三、作者共享快取伺服器（區分商店版與獨立版）',
      paragraphs: [
        '首次啟動時，程式會跳窗徵求您的選擇；在您點選「確定」前，不會向作者伺服器傳送任何請求，之後可隨時在「設定」中一鍵關閉。',
      ],
      bullets: [
        'Microsoft Store（MSIX）版本 — 嚴格「唯查不傳」：預設開啟「伺服器代查」並在程式碼層鎖死僅允許查詢白名單介面（challenge / hello / lookup / urgent / beat）。開局時僅傳送遊戲伺服器區、本局玩家的公開遊戲帳號編號（無編號時傳遊戲暱稱）及哪一位是您本人，以從共享快取讀取現成戰績或由伺服器代查；商店版絕不上傳玩家戰績、7 天戰績、核驗結果、對局特徵包或重播檔。',
        '獨立桌面版：在「收集對局資訊幫助改進」與對應模式開關均勾選時，除共享快取查詢與緊急代查外，可在對局結束後加密上傳去除原始重播的對局特徵資料用於模型研究；本人駕駛測試船的對局會自動跳過，未勾選任何模式時同樣唯查不傳。',
      ],
    },
    {
      heading: '四、可選匿名線上統計',
      paragraphs: [
        '用於估算同時使用本工具的玩家規模，在您未於首次跳窗按確定前不會觸發，且可在「設定」中隨時關閉：',
      ],
      bullets: [
        'Microsoft Store（MSIX）版本預設不勾選「匿名統計」；即使手動勾選，也僅包含（1）每台電腦上每個遊戲帳號首次執行時請求一次 GitHub 計數小檔案，（2）程式執行期間每小時回報一次「使用中狀態、程式版本號、介面顯示語言」。不傳送玩家暱稱、遊戲帳號、伺服器區或任何戰績。',
        '獨立桌面版同時開啟「收集對局資訊幫助改進」時，每小時心跳會附帶所在遊戲伺服器區。',
      ],
    },
    {
      heading: '五、加速站代理節點',
      paragraphs: [
        '當您處於 GitHub 直連較慢的網路環境並由用戶端透過公開鏡像加速節點取得伺服器位址清單、公告配圖或計數小檔案時，對應的鏡像伺服器會依標準 HTTPS 協定看到您的連線 IP 與請求路徑；上述請求不包含您的遊戲戰績或本機記錄。',
      ],
    },
    {
      heading: '六、使用者主動提交的回饋與診斷資訊',
      paragraphs: [
        '僅在您手動點選「說明 → 回饋 ›」並確認傳送時（且須已確認首次啟動跳窗），程式才會加密上傳您填寫的回饋內容、執行日誌（已遮蔽 Windows 使用者名稱）、目前設定、程式/系統版本以及您目前的遊戲帳號與伺服器區，用於定位故障與回覆問題。',
      ],
    },
    {
      heading: '七、其他玩家識別與遊戲目錄權限說明',
      paragraphs: [
        '程式顯示及代查時傳遞的第三方玩家資訊，僅限遊戲官方公開戰績系統內已公開的遊戲帳號編號與遊戲暱稱（以及內建的公開榜單高分帳號編號），不涉及任何現實身分資訊（PII），亦不用於商業畫像、廣告推播或資料交易。',
        '關於遊戲目錄存取：Microsoft Store（MSIX）版本對遊戲安裝目錄嚴格保持唯讀，絕不自動寫入、修改或刪除遊戲目錄內的任何檔案（僅在您主動點選「開啟外掛資料夾」時將唯讀好友外掛匯出至商店版私有資料目錄供您自行決定是否複製）。',
      ],
    },
    {
      heading: '八、資料控制、刪除與聯絡方式',
      paragraphs: [
        '您可以在「設定」中隨時關閉「伺服器代查」、「匿名統計」或「近 7 天戰績」，關閉後程式仍可完全依賴本機重播與公開官方介面運作；透過 Windows「設定 → 應用程式」解除安裝商店版（或刪除獨立版資料目錄）即可清除全部本機資料。',
        '如對資料處理有任何疑問，或需申請查詢、更正、刪除回饋或相關記錄，請透過 GitHub Issues 聯絡開發者：',
      ],
    },
  ],
  contactLabel: '隱私諮詢與刪除申請入口',
  contactAction: '前往 GitHub Issues 提交請求 ›',
};

const EN: PrivacyDoc = {
  metaTitle: 'Privacy Policy · PotatoRadar',
  metaDescription:
    'Privacy Policy for PotatoRadar (海猴通鉴): details on local storage, public game API queries, Microsoft Store lookup-only behavior, optional anonymous counts, user feedback, and data deletion.',
  eyebrow: 'Privacy & Compliance',
  title: 'Privacy Policy',
  updatedLabel: 'Effective / Updated',
  updatedDate: '2026-12-27',
  backHome: 'Back to Home',
  summary:
    'PotatoRadar is a free third-party companion tool for World of Warships statistics and replay analysis. It requires no account login, never reads or modifies game process memory, never collects game passwords, payment info, in-game chat text, or unrelated personal files, and never sells data or uses it for advertising.',
  sections: [
    {
      heading: '1. Data Stored Locally on Your Device',
      paragraphs: [
        'Replay parsing, battle history, recent stats, personal adjustment calculations, Notes (notes.json), layout settings (layout.json), and preferences are stored locally on your PC by default:',
      ],
      bullets: [
        'Microsoft Store (MSIX) edition: stored in the isolated app data folder (%LOCALAPPDATA%\\potato-radar-store\\), which Windows removes automatically when you uninstall the app.',
        'Standalone desktop edition: stored in %LOCALAPPDATA%\\potato-radar\\ or a portable data\\ folder beside the executable.',
      ],
    },
    {
      heading: '2. Direct Queries to Public Game & Community APIs',
      paragraphs: [
        'To display match rosters and ship baselines, the client makes direct read-only requests to public interfaces without requiring any login credentials:',
      ],
      bullets: [
        'Wargaming & Lesta Public APIs (Vortex and Public API): looks up public player stats and karma by in-game account ID or nickname.',
        'ShipTool & wows-numbers: fetches public ship strength and expected-value baseline tables on startup.',
        'Yuyuko 7-day public endpoint (optional, on-demand only): queried only when the 7-day stats toggle is enabled and you manually open a player detail panel; uses no private tokens.',
      ],
    },
    {
      heading: '3. Shared Cache Server (Store vs. Standalone)',
      paragraphs: [
        'On first launch, a consent dialog is shown. No requests are sent to our relay server before you confirm, and you can toggle these settings off anytime.',
      ],
      bullets: [
        'Microsoft Store (MSIX) edition — Strictly Lookup-Only: "Server lookup" is enabled by default after consent and is locked in code to a 5-endpoint read-only allowlist (challenge, hello, lookup, urgent, beat). At match start, it sends only the game server region, public in-game account IDs (or nicknames if IDs are missing) for that match, and which player is you, so cached stats can be returned or fetched on your behalf. The Store edition never uploads stats, 7-day stats, verification results, match feature packs, or replay files.',
        'Standalone desktop edition: only when both "Share battle info to help improve" and specific battle mode checkboxes are enabled, encrypted battle feature summaries (never raw replay files or chat) may be uploaded post-match for win-rate model research. Matches played in test ships are skipped automatically.',
      ],
    },
    {
      heading: '4. Optional Anonymous Usage Count',
      paragraphs: [
        'Used solely to estimate active user counts. Never triggered before first-launch confirmation, and toggleable anytime in Settings:',
      ],
      bullets: [
        'In the Microsoft Store (MSIX) edition, "Anonymous count" is OFF by default. If manually enabled, it performs only (1) a one-time fetch of a tiny counter file on GitHub per game account on that PC, and (2) an hourly active heartbeat carrying only active status, app version, and display language—never your name, account ID, stats, or game server.',
        'In the standalone edition, if "Share battle info to help improve" is also enabled, the hourly heartbeat includes the game server region.',
      ],
    },
    {
      heading: '5. Public Mirror Proxies',
      paragraphs: [
        'When fetching server lists, release news images, or the counter file through public CDN/mirror endpoints (for regions with slow GitHub connectivity), the mirror operator receives your standard HTTP connection IP address and requested asset path. None of these requests carry game stats or personal records.',
      ],
    },
    {
      heading: '6. User-Initiated Feedback & Diagnostics',
      paragraphs: [
        'Only when you explicitly open Help -> Feedback and submit a message (after confirming the initial consent dialog) does the app upload encrypted feedback text, diagnostic logs (with your Windows username redacted), current settings, app/OS version, and your active game account/region to help diagnose issues.',
      ],
    },
    {
      heading: '7. Third-Party Player Identifiers & Game Folder Policy',
      paragraphs: [
        'Any third-party player identifiers displayed or passed during server lookup consist exclusively of publicly accessible in-game account IDs and nicknames from official game stats services (plus public top-player leaderboard IDs). No real-world personally identifiable information (PII) is collected, and no data is sold, rented, or used for ads or commercial profiling.',
        'Game directory policy: the Microsoft Store (MSIX) edition treats game installation folders as strictly read-only and never writes or deletes any file there. When you request the optional read-only friends mod, it is staged inside the app’s private data folder for manual copying if you choose.',
      ],
    },
    {
      heading: '8. Your Controls, Deletion & Contact',
      paragraphs: [
        'You can turn off "Server lookup", "Anonymous count", or "7-day stats" anytime in Settings; local replay analysis and direct official lookups continue to work normally. Uninstalling the Store app via Windows Settings removes all local Store data.',
        'For questions, access, correction, or deletion requests regarding submitted feedback or related records, please contact the developer via GitHub Issues:',
      ],
    },
  ],
  contactLabel: 'Privacy Inquiries & Deletion Requests',
  contactAction: 'Open an issue on GitHub ›',
};

const JA: PrivacyDoc = {
  metaTitle: 'プライバシーポリシー · 海猿図鑑 PotatoRadar',
  metaDescription:
    '海猿図鑑（PotatoRadar）のプライバシーポリシー：ローカル保存データ、公開戦績 API 照会、Microsoft Store 版の照会専用仕様、任意統計、フィードバック、削除申請について。',
  eyebrow: 'プライバシーと規約',
  title: 'プライバシーポリシー',
  updatedLabel: '発効・更新日',
  updatedDate: '2026-12-27',
  backHome: 'トップへ戻る',
  summary:
    '海猿図鑑（PotatoRadar）は『World of Warships』向けの無料サードパーティ製戦績・リプレイ解析ツールです。アカウントログインは不要で、ゲームメモリの読み取りや改変を行わず、ゲームパスワード・決済情報・チャット本文・無関係な個人ファイルを収集しません。データの販売や広告プロファイリングも行いません。',
  sections: [
    {
      heading: '1. お使いの端末内にのみ保存されるデータ',
      paragraphs: [
        'リプレイ解析結果、直近戦績、個人補正計算、メモ帳（notes.json）、表示設定（layout.json）、各種設定は既定でローカル端末内にのみ保存されます。',
      ],
      bullets: [
        'Microsoft Store（MSIX）版：Windows が割り当てるアプリ専用領域（%LOCALAPPDATA%\\potato-radar-store\\）に保存され、Store 版をアンインストールすると同時に削除されます。',
        '通常デスクトップ版：%LOCALAPPDATA%\\potato-radar\\ または実行ファイル隣の data\\ フォルダに保存されます。',
      ],
    },
    {
      heading: '2. 公式および公開戦績インターフェースへの直接照会',
      paragraphs: [
        '編成画面や艦艇基準値の表示のため、クライアントはログイン情報なしで以下の公開サービスへ読み取り専用リクエストを行います。',
      ],
      bullets: [
        'Wargaming / Lesta 公式公開 API（Vortex・Public API）：プレイヤーのゲームアカウント ID または名前から公開戦績・カルマを取得します。',
        'ShipTool・wows-numbers：起動時に公開されている艦艇強度・期待値テーブルを取得します。',
        'Yuyuko 7 日間戦績 API（任意・オンデマンドのみ）：「直近7日戦績」をオンにし、編成で特定プレイヤーを直接開いた場合のみ公開 API に照会します（プライベートトークン不使用）。',
      ],
    },
    {
      heading: '3. 作者の共有キャッシュサーバー（Store 版と通常版の違い）',
      paragraphs: [
        '初回起動時に確認ダイアログを表示し、「OK」を押すまでサーバーへ一切送信しません。後から「設定」でいつでもオフにできます。',
      ],
      bullets: [
        'Microsoft Store（MSIX）版 — 照会専用・送信なし：「サーバー代理照会」は同意後オンになりますが、コード上で 5 つの読み取り・照会用エンドポイント（challenge / hello / lookup / urgent / beat）のみに制限されています。試合開始時にサーバー地域、当試合の公開プレイヤー ID（不明時は名前）、および自分が誰かのみを送信して共有キャッシュ照会・代理照会を行います。Store 版が戦績・7 日間戦績・検証結果・対戦特徴パック・リプレイファイルをアップロードすることは一切ありません。',
        '通常デスクトップ版：「対戦情報を共有して改善に協力」および対象モードのチェックをオンにした場合のみ、共有キャッシュ照会に加えて試合終了後に生リプレイを含まない暗号化特徴データを送信する場合があります（テスト艦での対戦は自動除外）。',
      ],
    },
    {
      heading: '4. 任意の匿名利用統計',
      paragraphs: [
        'アクティブ利用者数の概算把握にのみ使用され、初回同意前には送信されず、「設定」からいつでも変更できます。',
      ],
      bullets: [
        'Microsoft Store（MSIX）版では「匿名統計」は既定でオフです。手動でオンにした場合のみ、（1）PC 上で各アカウント初回使用時に GitHub 上の小さなファイルを 1 回取得、（2）起動中 1 時間ごとに「使用中ステータス・バージョン・表示言語」のみを送信します。名前・アカウント・戦績・サーバー地域は送信しません。',
        '通常デスクトップ版で「対戦情報を共有して改善に協力」もオンの場合は、毎時ハートビートにサーバー地域が含まれます。',
      ],
    },
    {
      heading: '5. ミラー・プロキシ経由の取得',
      paragraphs: [
        'GitHub への直接接続が遅い環境で、サーバー一覧・更新画像・カウント用ファイルを公開ミラー経由で取得する場合、標準の HTTPS 通信としてミラー運営側に接続元 IP とリクエストパスが伝わります。ゲーム戦績や個人データは含まれません。',
      ],
    },
    {
      heading: '6. ユーザー主導のフィードバック送信',
      paragraphs: [
        '「ヘルプ → ご意見 ›」からユーザーが手動で送信した場合に限り（初回同意済みの場合のみ）、入力内容・動作ログ（Windows ユーザー名はマスク済み）・設定・アプリ/OS バージョン・現在のゲームアカウントおよびサーバー地域を暗号化して送信します。',
      ],
    },
    {
      heading: '7. 他プレイヤー識別子およびゲームフォルダの扱い',
      paragraphs: [
        '表示や代理照会で扱う他プレイヤー情報は、公式戦績サービス上で公開されているゲーム内アカウント ID とプレイヤー名（および公開ランキングの上位 ID リスト）に限られます。実在の個人情報（PII）は取得せず、販売・広告・商業プロファイリングには一切使用しません。',
        'ゲームフォルダへのアクセス：Microsoft Store（MSIX）版はゲームフォルダを厳格に読み取り専用として扱い、ファイルの書き込み・削除を一切行いません。任意の読み取り専用フレンド MOD が必要な場合は、アプリ専用データフォルダに出力されたファイルをユーザーが手動でコピーする案内を行います。',
      ],
    },
    {
      heading: '8. 管理・削除およびお問い合わせ',
      paragraphs: [
        '「設定」から「サーバー代理照会」「匿名統計」「直近7日戦績」をいつでもオフにできます。オフにしてもローカルのリプレイ解析と公式 API の直接照会はそのまま利用できます。Windows の「設定 → アプリ」からアンインストールすると Store 版のローカルデータはすべて削除されます。',
        'データの扱いやフィードバック記録の照会・訂正・削除に関するご連絡は、GitHub Issues よりお寄せください。',
      ],
    },
  ],
  contactLabel: 'プライバシーに関するお問い合わせ・削除申請',
  contactAction: 'GitHub Issues でリクエストを作成 ›',
};

const PRIVACY_BY_LOCALE: Record<Locale, PrivacyDoc> = {
  'zh-cn': ZH_CN,
  'zh-tw': ZH_TW,
  en: EN,
  ja: JA,
};

export function getPrivacyDoc(locale: Locale): PrivacyDoc {
  return PRIVACY_BY_LOCALE[locale];
}
