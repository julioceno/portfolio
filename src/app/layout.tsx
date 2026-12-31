import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';

import { Footer } from '@/components/layout/footer/footer';
import { ptBR } from '@/content/pt-BR';
import { LocaleProvider } from '@/i18n/locale-provider';
import { defaultLocale, isLocale, localeCookieName } from '@/i18n/locale.types';
import { siteUrl } from '@/lib/seo/site-url';
import '@/styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  ...ptBR.metadata,
  metadataBase: new URL(siteUrl),
  alternates: { canonical: siteUrl },
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
  openGraph: {
    ...ptBR.metadata,
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
  },
};

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const preference = (await cookies()).get(localeCookieName);
  const initialLocale = isLocale(preference?.value) ? preference.value : defaultLocale;

  return (
    <html lang={initialLocale} className={inter.variable}>
      <body>
        <LocaleProvider initialLocale={initialLocale} migrateLegacyPreference={!preference}>
          {children}
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
