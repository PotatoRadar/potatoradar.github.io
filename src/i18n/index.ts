import type { Locale, LocaleContent } from './types';
import { zhCn } from './zh-cn';
import { zhTw } from './zh-tw';
import { en } from './en';
import { ja } from './ja';

export type { Locale, LocaleContent, ShowcaseItem, HighlightItem } from './types';

export const LOCALES: readonly Locale[] = ['zh-cn', 'zh-tw', 'en', 'ja'];

export const LOCALE_META: Record<
  Locale,
  {
    label: string;
    shortLabel: string;
    path: string;
    htmlLang: string;
    ogLocale: string;
  }
> = {
  'zh-cn': {
    label: '简体中文',
    shortLabel: '简中',
    path: '/',
    htmlLang: 'zh-CN',
    ogLocale: 'zh_CN',
  },
  'zh-tw': {
    label: '繁體中文',
    shortLabel: '繁中',
    path: '/zh-tw/',
    htmlLang: 'zh-TW',
    ogLocale: 'zh_TW',
  },
  en: {
    label: 'English',
    shortLabel: 'EN',
    path: '/en/',
    htmlLang: 'en',
    ogLocale: 'en_US',
  },
  ja: {
    label: '日本語',
    shortLabel: '日本語',
    path: '/ja/',
    htmlLang: 'ja',
    ogLocale: 'ja_JP',
  },
};

const CONTENT: Record<Locale, LocaleContent> = {
  'zh-cn': zhCn,
  'zh-tw': zhTw,
  en,
  ja,
};

export function getLocaleContent(locale: Locale): LocaleContent {
  return CONTENT[locale];
}
