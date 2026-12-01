export type ThemeMode = 'dark' | 'light';
export type Language = 'en' | 'fa';
export type Direction = 'ltr' | 'rtl';
export type ScrollDirection = 'up' | 'down' | 'idle';
export type SectionKey = 'home' | 'about' | 'team' | 'projects' | 'blog' | 'contact';

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  x?: string;
  website?: string;
}

export interface LocalizedText {
  en: string;
  fa: string;
}

export interface Member {
  id: string;
  slug: string;
  name: LocalizedText;
  role: LocalizedText;
  specialty: LocalizedText;
  shortBio: LocalizedText;
  avatarUrl: string;
  avatarThumbUrl?: string;
  avatarAlt: LocalizedText;
  accentColor: string;
  accentGradient: string;
  focusArea: LocalizedText;
  socials: SocialLinks;
}

export type ProjectVisualKind = 'techsphere' | 'devconnect' | 'taskflow' | 'aistudio';

export interface Project {
  id: string;
  slug: string;
  title: string;
  summary: LocalizedText;
  description: LocalizedText;
  technologies: string[];
  year: string;
  category: LocalizedText;
  imageUrl?: string;
  imageThumbUrl?: string;
  imageAlt: LocalizedText;
  visualKind: ProjectVisualKind;
  featured: boolean;
  liveUrl?: string;
  repoUrl?: string;
}

export type ArticleVisualKind = 'workspace' | 'nextjs' | 'design-system';

export interface Article {
  id: string;
  slug: string;
  title: LocalizedText;
  category: LocalizedText;
  publishedAt: LocalizedText;
  dateTime: string;
  readTime: LocalizedText;
  authorName: LocalizedText;
  authorRole: LocalizedText;
  excerpt: LocalizedText;
  imageUrl?: string;
  imageThumbUrl?: string;
  imageAlt: LocalizedText;
  visualKind: ArticleVisualKind;
}

export interface Slide {
  id: string;
  memberId: string;
  eyebrow: LocalizedText;
  headlineHighlight: LocalizedText;
  caption: LocalizedText;
  accentHex: string;
  accentSoft: string;
  metricValue: string;
  metricLabel: LocalizedText;
}

export interface NavItem {
  key: SectionKey;
  sectionId: SectionKey;
  href: string;
}

export type HomePreviewItem =
  | { kind: 'member'; data: Member }
  | { kind: 'project'; data: Project }
  | { kind: 'article'; data: Article }
  | null;

export interface HeroSpotlightStat {
  label: LocalizedText;
  value: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}
