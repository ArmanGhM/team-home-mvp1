import type { Language, SectionKey } from '../types/home.types';
import { enTranslations } from './translations.en';
import { faTranslations } from './translations.fa';

export interface TranslationSchema {
  meta: {
    title: string;
    description: string;
  };
  skipToContent: string;
  nav: {
    home: string;
    about: string;
    team: string;
    projects: string;
    blog: string;
    contact: string;
    joinTeam: string;
    openMenu: string;
    closeMenu: string;
    switchToLight: string;
    switchToDark: string;
    switchLanguage: string;
  };
  sections: Record<SectionKey, string>;
  hero: {
    badge: string;
    headlineLine1: string;
    headlineLine2: string;
    headlineHighlightStatic: string;
    headlinePersianFull?: {
      prefix: string;
      highlight: string;
      suffix: string;
    };
    subtitle: string;
    exploreWork: string;
    watchStory: string;
    stats: {
      membersValue: string;
      membersLabel: string;
      projectsValue: string;
      projectsLabel: string;
      dreamsValue: string;
      dreamsLabel: string;
      goalValue: string;
      goalLabel: string;
    };
    slider: {
      regionLabel: string;
      prevSlide: string;
      nextSlide: string;
      pauseAutoplay: string;
      resumeAutoplay: string;
      autoLabel: string;
      pausedLabel: string;
      paginationLabel: string;
    };
  };
  storyModal: {
    title: string;
    description: string;
    closeLabel: string;
    closeButton: string;
    exploreProjects: string;
  };
  about: {
    kicker: string;
    titlePart1: string;
    titleHighlight1: string;
    titlePart2: string;
    titleHighlight2: string;
    description: string;
    learnMore: string;
    sculptureCaptionLabel: string;
    sculptureCaptionText: string;
    pillars: {
      innovative: { title: string; description: string };
      collaborative: { title: string; description: string };
      growth: { title: string; description: string };
    };
  };
  team: {
    kicker: string;
    titlePart1: string;
    titleHighlight1: string;
    titleConnector: string;
    titleHighlight2: string;
    collaborateCta: string;
    detailsAriaPrefix: string;
    modalFocusLabel: string;
    closeModal: string;
    contactMemberCta: string;
  };
  projects: {
    kicker: string;
    titlePart1: string;
    titleHighlight: string;
    titlePart2: string;
    viewAll: string;
    showFeatured: string;
    stackLabel: string;
    repoLabel: string;
    closeModal: string;
  };
  blog: {
    kicker: string;
    title: string;
    viewAll: string;
    showLess: string;
    byPrefix: string;
    readMore: string;
    closeModal: string;
  };
  contact: {
    kicker: string;
    titlePart1: string;
    titleHighlight: string;
    subtitle: string;
    location: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      responseHint: string;
      submit: string;
      successTitlePrefix: string;
      successBody: string;
      sendAnother: string;
      errors: {
        name: string;
        emailRequired: string;
        emailInvalid: string;
        message: string;
      };
    };
  };
  footer: {
    tagline: string;
    copyright: string;
    backToTop: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: enTranslations,
  fa: faTranslations,
};
