export type Locale = 'zh-cn' | 'zh-tw' | 'en' | 'ja';

export interface ShowcaseItem {
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  imageCaption: string;
  frameTitle: string;
  /** Render inside a dark HUD canvas for compact dark overlays (e.g. mini mode). */
  darkCanvas?: boolean;
  /** Reverse horizontal order on desktop. */
  reverse?: boolean;
}

export interface HighlightItem {
  index: string;
  title: string;
  description: string;
}

export interface LocaleContent {
  meta: {
    title: string;
    description: string;
    ogLocale: string;
    htmlLang: string;
  };
  brand: {
    name: string;
    secondary: string;
  };
  nav: {
    features: string;
    team: string;
    github: string;
    themeToggle: string;
    langLabel: string;
  };
  hero: {
    platform: string;
    license: string;
    latestBadge: string;
    checkVersion: string;
    checkingVersion: string;
    retryVersion: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    mirrorCta?: string;
    mirrorNote?: string;
    sourceLink: string;
    note: string;
    serversLabel: string;
    servers: string;
    frameTitle: string;
    screenshot: string;
    screenshotAlt: string;
    screenshotCaption: string;
  };
  features: {
    sectionEyebrow: string;
    sectionTitle: string;
    sectionSubtitle: string;
    showcases: ShowcaseItem[];
    highlights: HighlightItem[];
  };
  team: {
    sectionEyebrow: string;
    sectionTitle: string;
    sectionSubtitle: string;
    joinPrompt: string;
    joinLink: string;
  };
  footer: {
    ctaTitle: string;
    ctaDesc: string;
    orgLink: string;
    repoLink: string;
    privacyLink: string;
    supportLabel: string;
    afdian: string;
    bmac: string;
    qqLabel: string;
    licenseNote: string;
    licenseExceptionLabel: string;
    disclaimer: string;
  };
}
