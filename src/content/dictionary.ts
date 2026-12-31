import type { Locale } from '@/i18n/locale.types';

export type Dictionary = {
  metadata: {
    title: string;
    description: string;
  };
  header: {
    brand: string;
    homeLabel: string;
    navigationLabel: string;
    mobileMenu: string;
    links: readonly { label: string; href: string }[];
    languageLabel: string;
    languages: Record<Locale, string>;
    social: { github: string; linkedin: string };
  };
  hero: {
    eyebrow: string;
    firstName: string;
    lastName: string;
    punctuation: string;
    roles: readonly string[];
    description: string;
    descriptionBeforeEmployer: string;
    employer: string;
    descriptionAfterEmployer: string;
    primaryAction: string;
    resumeAction: string;
    resumeTitle: string;
    resumeHref: string;
    portraitAlt: string;
  };
  about: {
    label: string;
    title: readonly [string, string];
    lead: string;
    paragraphs: readonly string[];
    facts: readonly { label: string; value: string | readonly string[] }[];
  };
  footer: {
    location: string;
  };
};
