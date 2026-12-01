import type { NavItem, SectionKey } from '../types/home.types';

export const HOME_SECTION_IDS: readonly SectionKey[] = [
  'home',
  'about',
  'team',
  'projects',
  'blog',
  'contact',
];

export const HOME_NAV_ITEMS: readonly NavItem[] = [
  { key: 'home', sectionId: 'home', href: '#home' },
  { key: 'about', sectionId: 'about', href: '#about' },
  { key: 'team', sectionId: 'team', href: '#team' },
  { key: 'projects', sectionId: 'projects', href: '#projects' },
  { key: 'blog', sectionId: 'blog', href: '#blog' },
  { key: 'contact', sectionId: 'contact', href: '#contact' },
];
