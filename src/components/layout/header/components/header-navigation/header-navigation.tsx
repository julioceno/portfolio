'use client';

import { Equal, X } from 'lucide-react';
import { LazyMotion, domAnimation } from 'motion/react';
import { useId } from 'react';

import { useLocale } from '@/i18n/use-locale';

import styles from '../../header.module.css';
import { useMobileMenu } from '../../hooks/use-mobile-menu';
import { Brand } from '../brand/brand';
import { LanguageToggle } from '../language-toggle/language-toggle';
import { MobileMenu } from '../mobile-menu/mobile-menu';
import { SocialLinks } from '../social-links/social-links';
import { NavigationItems } from './navigation-items';

export function HeaderNavigation() {
  const {
    dictionary: { header },
  } = useLocale();
  const { isOpen, navigationRef, triggerRef, toggle, close } = useMobileMenu();
  const linksId = useId();

  return (
    <nav className={styles.navigation} aria-label={header.navigationLabel} ref={navigationRef}>
      <Brand path={header.brand} label={header.homeLabel} />
      <div className={styles.actions}>
        <SocialLinks labels={header.social} />
        <LanguageToggle />
        <button
          type='button'
          className={styles.menuToggle}
          aria-label={header.mobileMenu}
          aria-expanded={isOpen}
          aria-controls={isOpen ? linksId : undefined}
          ref={triggerRef}
          onClick={toggle}
        >
          <span>{header.mobileMenu}</span>
          {isOpen ? <X size={20} aria-hidden='true' /> : <Equal size={20} aria-hidden='true' />}
        </button>
      </div>
      <LazyMotion features={domAnimation} strict>
        <ul className={styles.links}>
          <NavigationItems links={header.links} />
        </ul>
        <MobileMenu id={linksId} links={header.links} isOpen={isOpen} close={close} />
      </LazyMotion>
    </nav>
  );
}
