'use client';

import { createContext, useEffect, useSyncExternalStore, type ReactNode } from 'react';

import type { Dictionary } from '@/content/dictionary';
import { en } from '@/content/en';
import { ptBR } from '@/content/pt-BR';

import { isLocale, localeCookieName, type Locale, type LocaleContextValue } from './locale.types';

const dictionaries: Record<Locale, Dictionary> = { 'pt-BR': ptBR, en };
const listeners = new Set<() => void>();
let sessionLocale: Locale | undefined;

export const LocaleContext = createContext<LocaleContextValue | null>(null);

function readLocaleCookie() {
  const prefix = `${localeCookieName}=`;
  return document.cookie
    .split('; ')
    .find((cookie) => cookie.startsWith(prefix))
    ?.slice(prefix.length);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function setLocale(locale: Locale) {
  sessionLocale = locale;
  document.documentElement.lang = locale;

  try {
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${localeCookieName}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    if (readLocaleCookie() === locale) {
      window.localStorage.removeItem(localeCookieName);
    }
  } catch {
    // The current page still switches language if persistence is blocked.
  }

  listeners.forEach((listener) => listener());
}

function migrateLegacyLocale() {
  try {
    if (readLocaleCookie() !== undefined) return;

    const legacyLocale = window.localStorage.getItem(localeCookieName);
    if (isLocale(legacyLocale)) setLocale(legacyLocale);
  } catch {
    // The server preference is sufficient if legacy storage is unavailable.
  }
}

type LocaleProviderProps = Readonly<{
  children: ReactNode;
  initialLocale: Locale;
  migrateLegacyPreference: boolean;
}>;

export function LocaleProvider({
  children,
  initialLocale,
  migrateLegacyPreference,
}: LocaleProviderProps) {
  const locale = useSyncExternalStore(
    subscribe,
    () => sessionLocale ?? initialLocale,
    () => initialLocale,
  );

  useEffect(() => {
    if (migrateLegacyPreference) migrateLegacyLocale();
  }, [migrateLegacyPreference]);

  return (
    <LocaleContext.Provider value={{ locale, dictionary: dictionaries[locale], setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}
