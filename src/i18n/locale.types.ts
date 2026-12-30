import type { Dictionary } from '@/content/dictionary';

export const localeCookieName = 'portfolio.locale';
export const supportedLocales = ['pt-BR', 'en'] as const;
export type Locale = (typeof supportedLocales)[number];
export const defaultLocale: Locale = 'pt-BR';

export function isLocale(value: unknown): value is Locale {
  return supportedLocales.some((locale) => locale === value);
}

export type LocaleContextValue = {
  locale: Locale;
  dictionary: Dictionary;
  setLocale: (locale: Locale) => void;
};
