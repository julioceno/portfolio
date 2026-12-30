import { ptBR } from '@/content/pt-BR';

import { HeroCopy } from './components/hero-copy/hero-copy';
import { HeroPortrait } from './components/hero-portrait/hero-portrait';
import styles from './hero.module.css';

export function Hero() {
  return (
    <section aria-labelledby='hero-name' className={styles.hero}>
      <div className={styles.composition}>
        <HeroCopy />
        <HeroPortrait alt={ptBR.hero.portraitAlt} />
      </div>
    </section>
  );
}
