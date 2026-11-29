import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../utils/cn';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  children: ReactNode;
  variant?: 'surface' | 'outline' | 'accent';
  size?: 'sm' | 'md';
}

const VARIANT_MAP = {
  surface:
    'bg-[var(--bg-elevated)] hover:bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[#FF6A00]/50',
  outline:
    'bg-transparent hover:bg-[var(--accent-orange-soft)] text-[var(--text-secondary)] hover:text-[#FF6A00] border border-[var(--border-strong)] hover:border-[#FF6A00]/60',
  accent:
    'bg-[#FF6A00]/12 hover:bg-[#FF6A00] text-[#FF6A00] hover:text-[#0A0A0A] border border-[#FF6A00]/35',
};

const SIZE_MAP = {
  sm: 'h-10 w-10',
  md: 'h-11 w-11',
};

export function IconButton({
  label,
  children,
  variant = 'surface',
  size = 'md',
  className,
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex items-center justify-center rounded-full shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6A00]',
        VARIANT_MAP[variant],
        SIZE_MAP[size],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
