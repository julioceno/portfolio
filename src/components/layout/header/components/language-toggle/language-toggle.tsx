import { Fragment } from 'react';

import { supportedLocales } from '@/i18n/locale.types';
import { useLocale } from '@/i18n/use-locale';

import styles from '../../header.module.css';

export function LanguageToggle() {
  const { locale, setLocale, dictionary } = useLocale();

  return (
    <div className={styles.languages} role='group' aria-label={dictionary.header.languageLabel}>
      {supportedLocales.map((language, index) => (
        <Fragment key={language}>
          {index > 0 && <span aria-hidden='true'>/</span>}
          <button
            type='button'
            lang={language}
            aria-pressed={locale === language}
            onClick={() => setLocale(language)}
          >
            {dictionary.header.languages[language]}
          </button>
        </Fragment>
      ))}
    </div>
  );
}
