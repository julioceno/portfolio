import Image from 'next/image';

import type { Dictionary } from '@/content/dictionary';
import { socialProfiles } from '@/content/profile-links';

import styles from '../../header.module.css';

const profiles = ['github', 'linkedin'] as const;

export function SocialLinks({ labels }: { labels: Dictionary['header']['social'] }) {
  return (
    <ul className={styles.social}>
      {profiles.map((profile) => (
        <li key={profile}>
          <a
            aria-label={labels[profile]}
            href={socialProfiles[profile]}
            target='_blank'
            rel='noopener noreferrer'
          >
            <Image src={`/icons/${profile}.svg`} alt='' width={18} height={18} unoptimized />
          </a>
        </li>
      ))}
    </ul>
  );
}
