import * as m from 'motion/react-m';

import type { Dictionary } from '@/content/dictionary';

import styles from '../../header.module.css';

type NavigationItemsProps = {
  links: Dictionary['header']['links'];
  onNavigate?: () => void;
};

const entrance = {
  open: { opacity: 1, y: 0 },
  closed: { opacity: 0.7, y: -3 },
};

export function NavigationItems({ links, onNavigate }: NavigationItemsProps) {
  return links.map(({ label, href }) => (
    <m.li key={href} variants={entrance}>
      <a className={styles.navItem} href={href} onClick={onNavigate}>
        {label}
      </a>
    </m.li>
  ));
}
