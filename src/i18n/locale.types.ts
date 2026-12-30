import type { Dictionary } from '@/content/dictionary';

export const defaultLocale = 'pt-BR';
export type Locale = typeof defaultLocale | 'en';

export type LocaleContextValue = {
  locale: Locale;
  dictionary: Dictionary;
  setLocale: (locale: Locale) => void;
};
