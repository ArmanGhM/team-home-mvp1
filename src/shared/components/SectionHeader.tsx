import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { cn } from '../utils/cn';
import { scrollToSection } from '../utils/scroll';

interface SectionHeaderProps {
  kicker: string;
  title: ReactNode;
  subtitle?: string;
  actionLabel?: string;
  actionSectionId?: string;
  onActionClick?: () => void;
  headingId?: string;
  className?: string;
}

export function SectionHeader({
  kicker,
  title,
  subtitle,
  actionLabel,
  actionSectionId,
  onActionClick,
  headingId,
  className,
}: SectionHeaderProps) {
  const { isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div
      className={cn(
        'flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10 md:mb-12',
        className,
      )}
    >
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2.5 mb-3">
          <span className="h-[2px] w-6 bg-[#FF6A00]" aria-hidden="true" />
          <span className="text-xs font-semibold tracking-wide text-[var(--text-secondary)]">
            {kicker}
          </span>
        </div>
        <h2
          id={headingId}
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.15] text-balance"
        >
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
            {subtitle}
          </p>
        )}
      </div>

      {actionLabel && onActionClick && (
        <button
          type="button"
          onClick={onActionClick}
          className="group inline-flex items-center gap-2 text-sm font-semibold text-[#FF6A00] hover:text-[#FFB347] transition-colors whitespace-nowrap shrink-0 self-start sm:self-end py-1 cursor-pointer"
        >
          <span>{actionLabel}</span>
          <ArrowIcon
            size={16}
            className={cn(
              'transition-transform duration-200',
              isRtl ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1',
            )}
            aria-hidden="true"
          />
        </button>
      )}

      {actionLabel && !onActionClick && actionSectionId && (
        <a
          href={`#${actionSectionId}`}
          onClick={(event) => {
            event.preventDefault();
            scrollToSection(actionSectionId);
          }}
          className="group inline-flex items-center gap-2 text-sm font-semibold text-[#FF6A00] hover:text-[#FFB347] transition-colors whitespace-nowrap shrink-0 self-start sm:self-end py-1"
        >
          <span>{actionLabel}</span>
          <ArrowIcon
            size={16}
            className={cn(
              'transition-transform duration-200',
              isRtl ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1',
            )}
            aria-hidden="true"
          />
        </a>
      )}
    </div>
  );
}
