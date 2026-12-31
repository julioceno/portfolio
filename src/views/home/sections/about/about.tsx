'use client';

import { LazyMotion, domAnimation, stagger, useReducedMotion, type Variants } from 'motion/react';
import * as m from 'motion/react-m';

import { Fragment } from 'react';

import { useLocale } from '@/i18n/use-locale';

import styles from './about.module.css';

const sequence: Variants = {
  entered: { transition: { delayChildren: stagger(0.035) } },
};

const reveal: Variants = {
  entered: {
    opacity: [0.8, 1],
    y: [6, 0],
    transition: { duration: 0.32, ease: 'easeOut' },
  },
};

export function About() {
  const {
    dictionary: { about },
  } = useLocale();
  const reduceMotion = useReducedMotion();

  return (
    <LazyMotion features={domAnimation} strict>
      <m.section
        id='sobre'
        aria-labelledby='about-title'
        className={styles.section}
        tabIndex={-1}
        initial={false}
        whileInView={reduceMotion ? undefined : 'entered'}
        viewport={{ once: true, amount: 0.15 }}
        variants={sequence}
      >
        <m.div variants={reveal}>
          <p className={styles.label}>{about.label}</p>
          <h2 id='about-title' className={`text-chapter ${styles.title}`}>
            {about.title[0]}
            <br /> {about.title[1]}
          </h2>
        </m.div>

        <div className={styles.content}>
          <m.p className={styles.lead} variants={reveal}>
            {about.lead}
          </m.p>
          {about.paragraphs.map((paragraph, index) => (
            <m.p key={index} variants={reveal}>
              {paragraph}
            </m.p>
          ))}
          <dl className={styles.facts}>
            {about.facts.map(({ label, value }, index) => (
              <m.div key={index} variants={reveal}>
                <dt>{label}</dt>
                <dd>
                  {typeof value === 'string'
                    ? value
                    : value.map((entry, position) => (
                        <Fragment key={entry}>
                          {position > 0 && ' · '}
                          <span className={styles.factEntry}>{entry}</span>
                        </Fragment>
                      ))}
                </dd>
              </m.div>
            ))}
          </dl>
        </div>
      </m.section>
    </LazyMotion>
  );
}
