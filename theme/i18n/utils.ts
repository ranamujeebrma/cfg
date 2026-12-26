import commonEn from 'src/i18n/common/en.json';
import faqEn from 'src/i18n/faq/en.json';
import uiEn from 'src/i18n/ui/en.json';
import { defaultLocale, isLocale, locales, type Locale } from './locales';

export interface FaqItem {
  question: string;
  answer: string;
  /** Set to false to keep an entry in the file but off the page. */
  display?: boolean;
}

export type Translations = typeof uiEn & {
  common: typeof commonEn;
  faq: { title: string; items: FaqItem[] };
};

const uiFiles = import.meta.glob<{ default: unknown }>('/src/i18n/ui/*.json', { eager: true });
const faqFiles = import.meta.glob<{ default: unknown }>('/src/i18n/faq/*.json', { eager: true });
const commonFiles = import.meta.glob<{ default: unknown }>('/src/i18n/common/*.json', { eager: true });

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** Lays a locale over English, so any missing or empty key falls back to the English text. */
function withFallback<T>(base: T, override: unknown): T {
  if (isObject(base)) {
    const source = isObject(override) ? override : {};
    return Object.fromEntries(
      Object.entries(base).map(([key, value]) => [key, withFallback(value, source[key])]),
    ) as T;
  }
  if (Array.isArray(base)) return (Array.isArray(override) && override.length ? override : base) as T;
  return (override === undefined || override === '' ? base : override) as T;
}

/** Merges the interface, FAQ and shared label files of one locale. */
export function getTranslations(locale: Locale): Translations {
  const english: Translations = { ...uiEn, common: commonEn, faq: faqEn };
  return withFallback(english, {
    ...(uiFiles[`/src/i18n/ui/${locale}.json`]?.default as object | undefined),
    common: commonFiles[`/src/i18n/common/${locale}.json`]?.default,
    faq: faqFiles[`/src/i18n/faq/${locale}.json`]?.default,
  });
}

/** Reads the locale from the first URL segment. */
export function getLocaleFromUrl(url: URL): Locale {
  const segment = url.pathname.split('/')[1];
  return isLocale(segment) ? segment : defaultLocale;
}

/** Reads the locale from route params. */
export function getLocaleFromParams(params: Record<string, string | undefined>): Locale {
  return isLocale(params.locale) ? params.locale : defaultLocale;
}

/** Adds the locale prefix to a root-relative path; the default locale has none. */
export function getLocalizedUrl(path: string, locale: Locale): string {
  return locale === defaultLocale ? path : `/${locale}${path}`;
}

/** Only the home page is translated, so only links to it or its sections take a prefix. */
export function getNavUrl(href: string, locale: Locale): string {
  return href === '/' || href.startsWith('/#') ? getLocalizedUrl(href, locale) : href;
}

/** Static paths for the prefixed locales. */
export function getLocaleStaticPaths() {
  return locales.filter((locale) => locale !== defaultLocale).map((locale) => ({ params: { locale } }));
}

/** Fills `{name}` style slots in a translated string. */
export function fill(text: string, values: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (slot, key: string) => values[key] ?? slot);
}
