import type { ReactNode } from 'react';
import { cn } from '../../../../shared/utils/cn';

type SectionTone = 'default' | 'secondary' | 'elevated';

interface SectionProps {
  id?: string;
  children: ReactNode;
  tone?: SectionTone;
  compact?: boolean;
  className?: string;
  ariaLabelledBy?: string;
}

const TONE_CLASSES: Record<SectionTone, string> = {
  default: 'bg-[var(--bg-main)]',
  secondary: 'bg-[var(--bg-secondary)]',
  elevated: 'bg-[var(--bg-surface)]',
};

export function Section({
  id,
  children,
  tone = 'default',
  compact = false,
  className,
  ariaLabelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn(
        'relative overflow-hidden border-t border-[var(--border-subtle)] scroll-mt-16 md:scroll-mt-20',
        id && id !== 'home' && 'prism-section-deferred',
        compact ? 'py-14 md:py-20' : 'py-20 md:py-28',
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </section>
  );
}
