// Public entry point for PRISM4 Home Feature & Shared Visual System

// Pages
export { HomePage } from './pages/HomePage';

// Global Layout Components
export { SiteHeader } from './components/layout/SiteHeader';
export { SiteFooter } from './components/layout/SiteFooter';
export { Navbar } from './components/layout/Navbar';
export { MobileMenu } from './components/layout/MobileMenu';
export { Logo } from './components/layout/Logo';
export { ThemeToggle } from './components/layout/ThemeToggle';
export { LanguageToggle } from './components/layout/LanguageToggle';
export { ScrollProgress } from './components/layout/ScrollProgress';

// Reusable UI System
export { Button } from './components/ui/Button';
export type { ButtonProps, ButtonSize, ButtonVariant } from './components/ui/Button';
export { IconButton } from './components/ui/IconButton';
export { Badge } from './components/ui/Badge';
export { Container } from './components/ui/Container';
export { Reveal } from './components/ui/Reveal';
export { Section } from './components/ui/Section';
export { SectionHeader } from './components/ui/SectionHeader';
export { MemberCard } from './components/ui/MemberCard';
export { ProjectCard } from './components/ui/ProjectCard';
export { ArticleCard } from './components/ui/ArticleCard';
export { ProjectVisual, ArticleVisual } from './components/ui/VisualArtwork';

// Providers & Hooks
export { ThemeProvider, ThemeContext } from './providers/ThemeProvider';
export type { ThemeContextValue } from './providers/ThemeProvider';
export { LanguageProvider, LanguageContext } from './providers/LanguageProvider';
export type { LanguageContextValue } from './providers/LanguageProvider';
export { useTheme } from './hooks/useTheme';
export { useLanguage } from './hooks/useLanguage';
export { useActiveSection } from './hooks/useActiveSection';
export { useScrolled } from './hooks/useScrolled';
export { useMediaQuery } from './hooks/useMediaQuery';
export { useSwipe } from './hooks/useSwipe';
export { useHeroSlider } from './hooks/useHeroSlider';
export { useDesktopInteractive, useMagnetic, useTilt3D } from './hooks/usePointerEffects';

// Data, Types & Utils
export { HERO_SLIDES } from './data/slides';
export { HOME_NAV_ITEMS, HOME_SECTION_IDS } from './data/navigation';
export { TEAM_MEMBERS } from './data/team';
export { PROJECTS_DATA } from './data/projects';
export { ARTICLES_DATA } from './data/articles';
export { translations } from './data/translations';
export type { TranslationSchema } from './data/translations';
export type {
  Article,
  ArticleVisualKind,
  ContactFormErrors,
  ContactFormValues,
  Direction,
  HeroSpotlightStat,
  HomePreviewItem,
  Language,
  LocalizedText,
  Member,
  NavItem,
  Project,
  ProjectVisualKind,
  ScrollDirection,
  SectionKey,
  Slide,
  SocialLinks,
  ThemeMode,
} from './types/home.types';
export {
  clampProgress,
  calculateScrollProgress,
  resolveScrollDirection,
  isHeaderCompact,
  prefersReducedMotion,
  scrollToSection,
  scrollToPageTop,
} from './utils/scroll';
export {
  wrapSlideIndex,
  getNextSlideIndex,
  getPrevSlideIndex,
  resolveSwipeDirection,
  formatSlideNumber,
} from './utils/slider';
export { validateContactForm, hasContactErrors } from './utils/validation';
