export const defaultLocale = 'en';

/** Every supported locale: its own name for the switcher, its Open Graph code and its direction. */
export const localeInfo = {
  en: { name: 'English', og: 'en_US', dir: 'ltr' },
  hi: { name: 'हिन्दी', og: 'hi_IN', dir: 'ltr' },
  es: { name: 'Español', og: 'es_ES', dir: 'ltr' },
  ru: { name: 'Русский', og: 'ru_RU', dir: 'ltr' },
  fr: { name: 'Français', og: 'fr_FR', dir: 'ltr' },
  de: { name: 'Deutsch', og: 'de_DE', dir: 'ltr' },
  it: { name: 'Italiano', og: 'it_IT', dir: 'ltr' },
  pt: { name: 'Português', og: 'pt_BR', dir: 'ltr' },
  bn: { name: 'বাংলা', og: 'bn_BD', dir: 'ltr' },
  ja: { name: '日本語', og: 'ja_JP', dir: 'ltr' },
  ko: { name: '한국어', og: 'ko_KR', dir: 'ltr' },
  ms: { name: 'Bahasa Melayu', og: 'ms_MY', dir: 'ltr' },
  pl: { name: 'Polski', og: 'pl_PL', dir: 'ltr' },
  id: { name: 'Bahasa Indonesia', og: 'id_ID', dir: 'ltr' },
  ar: { name: 'العربية', og: 'ar_AR', dir: 'rtl' },
  bg: { name: 'Български', og: 'bg_BG', dir: 'ltr' },
  tr: { name: 'Türkçe', og: 'tr_TR', dir: 'ltr' },
  sv: { name: 'Svenska', og: 'sv_SE', dir: 'ltr' },
} as const;

export type Locale = keyof typeof localeInfo;

export const locales = Object.keys(localeInfo) as Locale[];

export const isLocale = (value: unknown): value is Locale =>
  typeof value === 'string' && Object.hasOwn(localeInfo, value);
