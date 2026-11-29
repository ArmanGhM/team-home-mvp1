import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface HeroBackdropProps {
  cursorPos: { x: number; y: number; active: boolean };
}

export function HeroBackdrop({ cursorPos }: HeroBackdropProps) {
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !layerRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to('.hero-float-slow', {
        y: -14,
        rotation: 6,
        duration: 5.8,
        stagger: 0.7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.hero-float-reverse', {
        y: 12,
        rotation: -8,
        duration: 7.4,
        stagger: 0.9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.hero-prism-3d', {
        y: -10,
        duration: 6.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, layerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={layerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Layer 1 & 2: Dark Orange Mesh & Large Radial Glow behind Team Showcase */}
      <div className="absolute inset-0 bg-prism-mesh" />
      <div
        className="absolute -top-28 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full opacity-45 dark:opacity-95"
        style={{
          background:
            'radial-gradient(circle at center, rgba(255,106,0,0.34) 0%, rgba(255,106,0,0.14) 36%, transparent 72%)',
        }}
      />

      {/* Layer 3: Translucent Orange Gradient Blob */}
      <div
        className="hidden sm:block absolute top-[14%] right-[4%] h-[480px] w-[480px] rounded-full opacity-40 dark:opacity-80"
        style={{
          background:
            'radial-gradient(circle, rgba(255,106,0,0.28) 0%, rgba(255,138,31,0.12) 45%, transparent 72%)',
        }}
      />

      {/* Layer 4: Thin Architectural Grid & Radial Fade */}
      <div className="prism-grid-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_22%,transparent_78%)]" />
      <div className="hidden lg:block absolute inset-x-0 top-[24%] h-px bg-gradient-to-r from-transparent via-[#FF6A00]/22 to-transparent" />

      {/* Desktop-Only Lightweight Cursor Glow */}
      {cursorPos.active && (
        <div
          className="hidden lg:block absolute -top-48 -left-48 h-96 w-96 rounded-full transition-opacity duration-300 will-change-transform"
          style={{
            transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)`,
            background:
              'radial-gradient(circle, rgba(255,106,0,0.24) 0%, rgba(255,179,71,0.08) 42%, transparent 70%)',
          }}
        />
      )}

      {/* Layer 5: Large 3D Translucent CSS Glass Prism Behind Team Stage */}
      <div className="hero-prism-3d hidden md:block absolute top-[14%] end-[7%] h-[390px] w-[390px] lg:h-[460px] lg:w-[460px]">
        {/* Outer Glowing Prism Shell */}
        <div
          className="clip-prism-triangle absolute inset-0 opacity-80"
          style={{
            background:
              'linear-gradient(155deg, rgba(255,179,71,0.28) 0%, rgba(255,106,0,0.1) 46%, rgba(255,255,255,0.02) 100%)',
            transform: 'rotate(-8deg) scale(1.02)',
          }}
        />
        {/* Inner Specular Glass Prism Core */}
        <div
          className="clip-prism-triangle absolute inset-4 backdrop-blur-md"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(255,106,0,0.07) 55%, rgba(5,5,5,0.35) 100%)',
            transform: 'rotate(-8deg)',
          }}
        />
        {/* Secondary Angled Prism Facet for 3D Depth */}
        <div
          className="clip-prism-triangle absolute inset-10 opacity-55"
          style={{
            background:
              'linear-gradient(125deg, rgba(255,138,31,0.2) 0%, transparent 62%)',
            transform: 'rotate(7deg) translateX(18px)',
          }}
        />
      </div>

      {/* Layer 7: Thin Curved Orange Light Trails (dual-stroke bloom without SVG filter raster lag) */}
      <svg
        viewBox="0 0 1440 760"
        fill="none"
        className="absolute inset-0 h-full w-full opacity-25 sm:opacity-65 dark:sm:opacity-90"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="prismTrailA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF5A00" stopOpacity="0" />
            <stop offset="35%" stopColor="#FF6A00" stopOpacity="0.65" />
            <stop offset="70%" stopColor="#FFB347" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#FFB347" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="prismTrailB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFB347" stopOpacity="0" />
            <stop offset="45%" stopColor="#FF8A1F" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#FF5A00" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M 120 190 C 440 75, 920 85, 1340 240"
          stroke="url(#prismTrailA)"
          strokeWidth="6"
          strokeOpacity="0.18"
        />
        <path
          d="M 120 190 C 440 75, 920 85, 1340 240"
          stroke="url(#prismTrailA)"
          strokeWidth="1.5"
        />
        <path
          className="hidden sm:block"
          d="M 480 620 C 740 480, 1080 510, 1380 340"
          stroke="url(#prismTrailB)"
          strokeWidth="5"
          strokeOpacity="0.16"
        />
        <path
          className="hidden sm:block"
          d="M 480 620 C 740 480, 1080 510, 1380 340"
          stroke="url(#prismTrailB)"
          strokeWidth="1.3"
        />
        <path
          d="M 620 110 C 860 220, 1180 180, 1390 120"
          stroke="url(#prismTrailA)"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
      </svg>

      {/* Layer 5b: Subtle Floating Geometric Shards, Diamonds & Rings (Hidden on Small Mobile) */}
      <div className="hidden md:block">
        <div
          className="hero-float-slow clip-prism-diamond absolute top-[18%] left-[46%] h-7 w-7 border border-[#FFB347]/40 bg-[#FF6A00]/15"
        />
        <div
          className="hero-float-reverse absolute top-[62%] left-[42%] h-9 w-9 rounded-full border border-[#FF6A00]/30"
        />
        <div
          className="hero-float-slow clip-prism-triangle absolute top-[22%] right-[6%] h-6 w-6 bg-gradient-to-br from-[#FFB347]/65 to-[#FF6A00]/20 opacity-80"
        />
        <div
          className="hero-float-reverse absolute bottom-[22%] right-[8%] h-3 w-3 rounded-full bg-[#FFB347]/70 shadow-[0_0_16px_rgba(255,179,71,0.8)]"
        />
        <div
          className="hero-float-slow clip-prism-diamond absolute top-[44%] left-[5%] h-4 w-4 bg-[#FF6A00]/35"
        />
      </div>

      {/* Layer 8: Subtle Film Grain / Noise */}
      <div className="prism-noise absolute inset-0" />
    </div>
  );
}
