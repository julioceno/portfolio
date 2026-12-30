import type { Dictionary } from '@/content/dictionary';
import { contactHref } from '@/content/profile-links';

import styles from '../../hero.module.css';

type HeroActionsProps = {
  labels: Pick<Dictionary['hero'], 'primaryAction' | 'resumeAction' | 'resumeTitle' | 'resumeHref'>;
};

export function HeroActions({ labels }: HeroActionsProps) {
  return (
    <div className={styles.actions}>
      <a className={styles.primary} href={contactHref}>
        {labels.primaryAction}
      </a>
      <a className={styles.resume} href={labels.resumeHref} download title={labels.resumeTitle}>
        {labels.resumeAction}
      </a>
    </div>
  );
}
