import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../../../shared/utils/cn';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'surface' | 'elevated' | 'glass';
}

const VARIANT_CLASSES = {
  surface:
    'border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 text-[var(--text-secondary)] hover:border-[#FF6A00]/55 hover:text-[var(--text-primary)]',
  elevated:
    'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[#FF6A00] hover:bg-[#FF6A00] hover:text-[#0A0A0A]',
  glass:
    'border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 text-[var(--text-primary)] hover:border-[#FF6A00]/55',
} as const;

export function IconButton({
  children,
  variant = 'surface',
  type = 'button',
  className,
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6A00]',
        VARIANT_CLASSES[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
