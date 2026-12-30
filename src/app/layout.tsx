import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';

import { ptBR } from '@/content/pt-BR';
import { LocaleProvider } from '@/i18n/locale-provider';
import { defaultLocale } from '@/i18n/locale.types';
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

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang={defaultLocale} className={inter.variable}>
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
