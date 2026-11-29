/**
 * PRISM4 Design System Tokens
 * Shared across Home, Team, Projects, and Blog features.
 */

export const PRISM_COLORS = {
  brand: {
    orange: '#FF6A00',
    orangeBright: '#FF8A1F',
    orangeDeep: '#CC5500',
  },
  dark: {
    bgMain: '#080808',
    bgSecondary: '#0D0D0D',
    bgSurface: '#141414',
    bgElevated: '#191919',
    textPrimary: '#F5F5F5',
    textSecondary: '#A3A3A3',
    textMuted: '#737373',
    borderSubtle: 'rgba(255, 255, 255, 0.08)',
    borderStrong: 'rgba(255, 255, 255, 0.16)',
  },
  light: {
    bgMain: '#F8F7F5',
    bgSecondary: '#F1EFEC',
    bgSurface: '#FFFFFF',
    bgElevated: '#FCFBFA',
    textPrimary: '#111111',
    textSecondary: '#4A4A4A',
    textMuted: '#6E6E6E',
    borderSubtle: 'rgba(17, 17, 17, 0.08)',
    borderStrong: 'rgba(17, 17, 17, 0.16)',
  },
} as const;

export const PRISM_TYPOGRAPHY = {
  fontDisplay: '"Plus Jakarta Sans", "Vazirmatn", system-ui, sans-serif',
  fontBody: '"Manrope", "Vazirmatn", system-ui, sans-serif',
  fontMono: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
  scale: {
    hero: 'clamp(2.35rem, 4.2vw, 4rem)',
    sectionTitle: 'clamp(1.85rem, 3vw, 2.75rem)',
    cardTitle: '1.125rem',
    body: '1rem',
    meta: '0.8125rem',
  },
} as const;

export const PRISM_SPACING = {
  containerMaxWidth: '1240px',
  sectionPaddingY: 'py-20 md:py-28',
  sectionPaddingCompactY: 'py-14 md:py-20',
  gridGap: 'gap-6 lg:gap-8',
} as const;

export const PRISM_RADII = {
  sm: '0.5rem',
  md: '0.875rem',
  lg: '1.25rem',
  xl: '1.5rem',
  full: '9999px',
} as const;

export const PRISM_TRANSITIONS = {
  fast: '150ms cubic-bezier(0.16, 1, 0.3, 1)',
  base: '250ms cubic-bezier(0.16, 1, 0.3, 1)',
  slow: '380ms cubic-bezier(0.16, 1, 0.3, 1)',
} as const;

export const PRISM_SHADOWS = {
  card: 'var(--shadow-card)',
  elevated: 'var(--shadow-elevated)',
  orangeGlow: '0 12px 32px -10px rgba(255, 106, 0, 0.42)',
} as const;
