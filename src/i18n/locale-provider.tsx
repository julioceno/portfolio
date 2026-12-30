'use client';

import { createContext, useEffect, useSyncExternalStore, type ReactNode } from 'react';

import type { Dictionary } from '@/content/dictionary';
import { en } from '@/content/en';
import { ptBR } from '@/content/pt-BR';
import { defaultLocale, type Locale, type LocaleContextValue } from './locale.types';

const dictionaries: Record<Locale, Dictionary> = { 'pt-BR': ptBR, en };
const storageKey = 'portfolio.locale';
const listeners = new Set<() => void>();
let sessionLocale: Locale | undefined;

export const LocaleContext = createContext<LocaleContextValue | null>(null);

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getLocale(): Locale {
  if (sessionLocale) return sessionLocale;

  try {
    const saved = window.localStorage.getItem(storageKey);
    return saved === 'en' || saved === defaultLocale ? saved : defaultLocale;
  } catch {
    return defaultLocale;
  }
}

function setLocale(locale: Locale) {
  sessionLocale = locale;
  try {
    window.localStorage.setItem(storageKey, locale);
  } catch {}
  listeners.forEach((listener) => listener());
}

function getServerLocale(): Locale {
  return defaultLocale;
}

export function LocaleProvider({ children }: Readonly<{ children: ReactNode }>) {
  const locale = useSyncExternalStore(subscribe, getLocale, getServerLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LocaleContext.Provider value={{ locale, dictionary: dictionaries[locale], setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}
