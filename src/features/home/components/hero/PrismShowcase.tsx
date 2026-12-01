import type { ReactNode } from 'react';

interface PrismShowcaseProps {
  accentHex: string;
  children: ReactNode;
}

export function PrismShowcase({ accentHex, children }: PrismShowcaseProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0C0C0C]/90 via-[#070707]/95 to-[#050505]">
      <svg
        aria-hidden="true"
        viewBox="0 0 420 320"
        fill="none"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full opacity-70"
        preserveAspectRatio="xMidYMid slice"
      >
        <g className="anim-float-slow">
          <path
            d="M224 22L388 282H60L224 22Z"
            stroke={accentHex}
            strokeOpacity="0.52"
            strokeWidth="1.5"
          />
          <path
            d="M224 66L342 250H106L224 66Z"
            stroke="#FFB347"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
          <circle cx="224" cy="22" r="2.5" fill="#FFB347" fillOpacity="0.9" />
        </g>
        <ellipse
          className="anim-orbit-slow"
          cx="224"
          cy="168"
          rx="172"
          ry="66"
          stroke="#FF8A1F"
          strokeOpacity="0.24"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
      </svg>

      {children}
    </div>
  );
}
