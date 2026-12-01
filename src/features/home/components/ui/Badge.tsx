import type { ReactNode } from 'react';
import { cn } from '../../../../shared/utils/cn';

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] whitespace-nowrap shrink-0',
        className,
      )}
    >
      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path d="M6 1L11 10H1L6 1Z" fill="#FF6A00" />
      </svg>
      <span>{children}</span>
    </span>
  );
}
