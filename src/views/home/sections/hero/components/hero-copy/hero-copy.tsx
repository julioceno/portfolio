'use client';

import { LazyMotion, MotionConfig, domAnimation, stagger, type Variants } from 'motion/react';
import * as m from 'motion/react-m';

import { useLocale } from '@/i18n/use-locale';

import styles from '../../hero.module.css';
import { HeroActions } from '../hero-actions/hero-actions';

const sequence: Variants = {
  shown: { transition: { delayChildren: stagger(0.045) } },
};

const entrance: Variants = {
  start: { y: 6 },
  shown: { y: 0, transition: { duration: 0.32, ease: 'easeOut' } },
};

export function HeroCopy() {
  const {
    dictionary: { hero },
  } = useLocale();
  const [discipline, location] = hero.eyebrow.split(' · ');

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion='user'>
        <m.div className={styles.copy} variants={sequence} initial='start' animate='shown'>
          <m.p className={styles.eyebrow} variants={entrance}>
            {discipline} <span aria-hidden='true'>·</span> {location}
          </m.p>
          <m.h1 id='hero-name' className={styles.name} variants={entrance}>
            {hero.firstName}{' '}
            <span>
              {hero.lastName}
              <span className='text-accent'>{hero.punctuation}</span>
            </span>
          </m.h1>
          <m.ul className={styles.roles} variants={entrance}>
            {hero.roles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </m.ul>
          <m.p className={styles.description} variants={entrance}>
            {hero.descriptionBeforeEmployer} <strong>{hero.employer}</strong>
            {hero.descriptionAfterEmployer}
          </m.p>
          <m.div variants={entrance}>
            <HeroActions labels={hero} />
          </m.div>
        </m.div>
      </MotionConfig>
    </LazyMotion>
  );
}
