import { cn } from '../utils/cn';

interface PrismLogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function PrismLogo({ className, showWordmark = true }: PrismLogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0', className)}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="prism4-grad-main" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF8A1F" />
            <stop offset="100%" stopColor="#FF6A00" />
          </linearGradient>
          <linearGradient id="prism4-grad-facet" x1="16" y1="3" x2="28" y2="27" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFB15E" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#CC5500" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <path
          d="M16 3.5L28.5 26.5H3.5L16 3.5Z"
          stroke="url(#prism4-grad-main)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M16 3.5L21.5 26.5H16V3.5Z"
          fill="url(#prism4-grad-facet)"
          opacity="0.35"
        />
        <path
          d="M16 11.5L22.5 22.8H9.5L16 11.5Z"
          fill="url(#prism4-grad-main)"
        />
      </svg>
      {showWordmark && (
        <span className="font-display text-lg font-extrabold tracking-tight text-[var(--text-primary)]">
          PRISM<span className="text-[#FF6A00]">4</span>
        </span>
      )}
    </span>
  );
}
