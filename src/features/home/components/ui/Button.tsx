import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { cn } from '../../../../shared/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseProps & {
  href: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-[#FF6A00] to-[#FF8A1F] hover:from-[#FF7A00] hover:to-[#FFB347] text-[#0A0A0A] font-semibold shadow-[0_10px_28px_-10px_rgba(255,106,0,0.6)] border border-transparent hover:scale-[1.02]',
  secondary:
    'bg-[var(--bg-elevated)] hover:bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] font-semibold hover:border-[#FF6A00]/50',
  outline:
    'bg-transparent hover:bg-[var(--accent-orange-soft)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:border-[#FF6A00]/65 font-medium',
  ghost:
    'bg-transparent hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-transparent font-medium',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-xs gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-12 px-6 text-sm sm:text-base gap-2.5',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center rounded-full whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6A00] disabled:opacity-50 disabled:pointer-events-none active:scale-[0.99]';

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', children, className } = props;
  const classes = cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className);

  if ('href' in props && props.href !== undefined) {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        aria-label={props.ariaLabel}
        onClick={props.onClick}
        className={classes}
      >
        {children}
      </a>
    );
  }

  const {
    type = 'button',
    variant: _v,
    size: _s,
    children: _c,
    className: _cl,
    ...rest
  } = props;
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
