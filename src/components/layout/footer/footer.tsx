'use client';

import Link from 'next/link';

import { useLocale } from '@/i18n/use-locale';

import styles from './footer.module.css';

export function Footer() {
  const {
    dictionary: { footer, header },
  } = useLocale();

  return (
    <footer className={styles.footer}>
      <span>{footer.location}</span>
      <Link href='/#inicio' aria-label={header.homeLabel}>
        {header.brand}
      </Link>
    </footer>
  );
}
