import {
  AnimatePresence,
  MotionConfig,
  stagger,
  useIsPresent,
  useReducedMotion,
} from 'motion/react';
import * as m from 'motion/react-m';

import type { Dictionary } from '@/content/dictionary';

import styles from '../../header.module.css';
import { NavigationItems } from '../header-navigation/navigation-items';

type MenuProps = {
  id: string;
  links: Dictionary['header']['links'];
  close: () => void;
};

function MenuPanel({ id, links, close }: MenuProps) {
  const reduceMotion = useReducedMotion();
  const isPresent = useIsPresent();

  return (
    <m.ul
      id={id}
      className={styles.mobileLinks}
      inert={!isPresent}
      initial={reduceMotion ? false : 'closed'}
      animate='open'
      exit='closed'
      variants={{
        open: {
          opacity: 1,
          y: 0,
          transition: {
            duration: reduceMotion ? 0 : 0.2,
            ease: 'easeOut',
            delayChildren: reduceMotion ? 0 : stagger(0.022),
          },
        },
        closed: {
          opacity: 0,
          y: reduceMotion ? 0 : -6,
          transition: { duration: reduceMotion ? 0 : 0.16, ease: 'easeIn' },
        },
      }}
    >
      <MotionConfig reducedMotion='user' transition={{ duration: reduceMotion ? 0 : 0.16 }}>
        <NavigationItems links={links} onNavigate={close} />
      </MotionConfig>
    </m.ul>
  );
}

export function MobileMenu({ isOpen, ...panel }: MenuProps & { isOpen: boolean }) {
  return <AnimatePresence>{isOpen && <MenuPanel {...panel} />}</AnimatePresence>;
}
