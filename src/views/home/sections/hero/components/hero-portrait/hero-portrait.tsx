'use client';

import Image from 'next/image';

import styles from '../../hero.module.css';
import { usePortraitReadiness } from './use-portrait-readiness';

const portraitSizes =
  '(width > 62.5rem) min(51.2vw, 42.8125rem), (min-width: 48rem) 55vw, min(93vw, 30rem)';

export function HeroPortrait({ alt }: { alt: string }) {
  const { status, imageRef, handleLoad } = usePortraitReadiness();

  return (
    <div className={styles.media}>
      <Image
        ref={imageRef}
        className={styles.portrait}
        data-status={status}
        src='/images/hero-portrait-transparent.webp'
        alt={alt}
        width={1152}
        height={1536}
        sizes={portraitSizes}
        loading='eager'
        fetchPriority='high'
        onLoad={handleLoad}
      />
    </div>
  );
}
