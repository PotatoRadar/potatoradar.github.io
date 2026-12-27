import type { LocaleContent } from './types';

export const zhCn: LocaleContent = {
  meta: {
    title: '海猴通鉴 · PotatoRadar —《战舰世界》开局水表与实时胜率雷达',
    description:
      '海猴通鉴（PotatoRadar）：《战舰世界》开局水表与实时胜率雷达。Windows 单文件免安装，免费无广告、主体源码公开，战绩、分房优劣、实时胜率与赛后复盘均在本机运算。',
    ogLocale: 'zh_CN',
    htmlLang: 'zh-CN',
  },
  brand: {
    name: '海猴通鉴',
    secondary: 'PotatoRadar',
  },
  nav: {
    features: '特性',
    team: '团队',
    github: 'GitHub',
    themeToggle: '切换明暗主题',
    langLabel: '选择语言',
  },
  hero: {
    platform: 'Windows 10/11 64 位',
    license: '免费 · 免安装',
    latestBadge: '最新版',
    checkVersion: '查看版本',
    checkingVersion: '查询中…',
    retryVersion: '重试查询',
    title: '进图三秒看穿全场，胜率与复盘都在本机算。',
    subtitle:
      '海猴通鉴是面向《战舰世界》的轻量开局雷达与对局分析工具。单文件免安装，进随机战自动呈现双方水表与分房优劣，局中实时跟踪胜率走势与集火目标，打完自动读取录像给出复盘。',
    primaryCta: '下载 Windows 版',
    secondaryCta: '便携压缩包 (.zip)',
    mirrorCta: '境内加速镜像下载',
    mirrorNote: 'GitHub 直连较慢时可选，同样直达最新版 exe',
    sourceLink: '查看源码与发行说明',
    note: '无需安装，下载即用；请确保未关闭《战舰世界》回放录制功能（默认开启），本应用依赖其运作。',
    serversLabel: '支持区服',
    servers: '亚服 / 美服 / 欧服 / 国服 / 莱服',
    frameTitle: '阵容 · 开局预判与中线对决',
    screenshot: '/images/screenshots/roster.png',
    screenshotAlt: '海猴通鉴阵容页：左侧显示开局预判胜率与分房优劣，右侧为两队玩家水表中线对决',
    screenshotCaption: '阵容页示例（截图中的玩家名为示例数据）。',
  },
  features: {
    sectionEyebrow: '特性',
    sectionTitle: '克制呈现每一局的关键信息',
    sectionSubtitle:
      '没有臃肿界面与多余装饰，把开局、局中、赛后最值得看的数据摆在清楚的位置。',
    showcases: [
      {
        eyebrow: '局中盯盘 · 小窗模式',
        title: '实时胜率与集火目标，不挡视野',
        description:
          '开打两分钟后切换为实时胜率模型，综合剩余船数、血量、点数与占点变化给出走势与伤害目标。右上角可一键切到深色半透明小窗，置顶并支持鼠标穿透。',
        bullets: [
          '两枚准星锁定最该集火的敌船，同时提示最沉不起的友船',
          '动态输出缺口与进度条（五五开 / 稳赢门槛自动切换）',
          '局势拐点与红绿预警及时提醒，换新时轻量闪烁提示',
        ],
        image: '/images/screenshots/mini.png',
        imageAlt: '海猴通鉴小窗模式：深色半透明整行色带，锁定集火目标并展示实时预警',
        imageCaption: '小窗悬浮模式：支持锁头置顶与鼠标穿透，单屏玩家也可安心使用。',
        frameTitle: 'Mini Overlay · 实时浮窗',
        darkCanvas: true,
      },
      {
        eyebrow: '赛后复盘 · 战绩与小本本',
        title: '打完自动读录像，看清每一天顺不顺',
        description:
          '对局结束后自动解析录像，修正伤害与裸经验，给出单局评价与关键拐点复盘；战绩页按天汇总随机、排位与军团战，配合个人小本本长期记录常遇玩家。',
        bullets: [
          '按天展示分房优劣与实际输赢对照，一眼分辨「翻盘」「翻车」与「预期胜场」',
          '拆解单野 / 双排 / 三排与单船表现，并沉淀长期画像',
          '内置小本本标签系统，下次同房自动在等级格浮出提醒',
        ],
        image: '/images/screenshots/stats.png',
        imageAlt: '海猴通鉴战绩页：按天统计分房顺不顺、单双三排与单船表现',
        imageCaption: '战绩页示例：支持按随机 / 排位 / 军团战分段查看并导入近 30 天录像。',
        frameTitle: '战绩统计 · 按天复盘',
        reverse: true,
      },
    ],
    highlights: [
      {
        index: '01',
        title: '全部本机运算',
        description: '战绩评分、分房优劣、实时胜率与录像复盘均在你的电脑上完成，历史数据可一键打包 zip 迁移。',
      },
      {
        index: '02',
        title: '单文件免安装',
        description: '基于 Rust 原生构建，直接运行 exe 或启用便携 data 目录，默认 1060 宽亦支持窄屏与竖屏。',
      },
      {
        index: '03',
        title: '原生四语切换',
        description: '界面内置简体中文、繁體中文、English 与 日本語，船名和地图名同步跟随切换。',
      },
      {
        index: '04',
        title: '免费无广告',
        description: '永久免费、无广告、无付费墙；主体源码公开可查，内置更新器自动校验签名与哈希。',
      },
    ],
  },
  team: {
    sectionEyebrow: '团队',
    sectionTitle: '来自 PotatoRadar 的几句话',
    sectionSubtitle:
      '了解本应用的开发团队',
    joinPrompt: '想一起改进海猴通鉴或提交问题反馈？',
    joinLink: '前往 PotatoRadar GitHub',
  },
  footer: {
    ctaTitle: '准备好了？打开下一局试试看。',
    ctaDesc: '单文件绿色运行，首次如遇 SmartScreen 提示放行即可；请确保未关闭《战舰世界》回放录制功能（默认开启），本应用需要依赖它运作。',
    orgLink: 'PotatoRadar 团队',
    repoLink: '项目源码仓库',
    privacyLink: '隐私政策',
    supportLabel: '赞助本应用的开发',
    afdian: '爱发电',
    bmac: 'Buy Me a Coffee',
    qqLabel: '交流 QQ 群',
    licenseNote: '主体源码按 GPL-3.0 协议开源；胜率预测模型及相关预编译模块为保留所有权利（All Rights Reserved），不适用 GPL-3.0。',
    licenseExceptionLabel: 'LICENSE-EXCEPTION',
    disclaimer:
      '海猴通鉴为社区开发工具，与 Wargaming.net /《World of Warships》及 Lesta Games /《Mir Korabley》官方均无隶属或背书关系。胜率仅供参考，祝武运昌隆。',
  },
};
