import { useId } from 'react';
import { cn } from '../../../../shared/utils/cn';

interface LogoProps {
  href?: string;
  className?: string;
  showWordmark?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

export function Logo({
  href,
  className,
  showWordmark = true,
  onClick,
  ariaLabel = 'PRISM4 Home',
}: LogoProps) {
  const uid = useId().replace(/:/g, '');
  const mainGradId = `prism4-main-${uid}`;
  const facetGradId = `prism4-facet-${uid}`;

  const content = (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-2 sm:gap-2.5 select-none whitespace-nowrap overflow-visible',
        className,
      )}
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="block h-7 w-7 sm:h-8 sm:w-8 shrink-0 object-contain overflow-visible"
      >
        <defs>
          <linearGradient id={mainGradId} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF8A1F" />
            <stop offset="100%" stopColor="#FF6A00" />
          </linearGradient>
          <linearGradient id={facetGradId} x1="16" y1="3" x2="28" y2="27" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFB15E" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#CC5500" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <path
          d="M16 4.5L28 26H4L16 4.5Z"
          stroke={`url(#${mainGradId})`}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M16 4.5L21.5 26H16V4.5Z"
          fill={`url(#${facetGradId})`}
          opacity="0.35"
        />
        <path
          d="M16 12L22 22.5H10L16 12Z"
          fill={`url(#${mainGradId})`}
        />
      </svg>

      {showWordmark && (
        <span
          dir="ltr"
          className="font-brand text-[17px] sm:text-lg font-extrabold leading-none tracking-tight text-[var(--text-primary)] whitespace-nowrap"
        >
          PRISM<span className="text-[#FF6A00]">4</span>
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={(event) => {
          event.preventDefault();
          onClick?.();
        }}
        aria-label={ariaLabel}
        className="inline-flex shrink-0 items-center rounded-lg py-1 overflow-visible focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6A00]"
      >
        {content}
      </a>
    );
  }

  return content;
}
