export type Dictionary = {
  metadata: {
    title: string;
    description: string;
  };
  header: {
    brand: string;
    navigationLabel: string;
    mobileMenu: string;
    links: readonly { label: string; href: string }[];
    languageLabel: string;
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
    portraitAlt: string;
  };
};
