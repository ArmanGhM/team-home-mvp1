import { cn } from '../../../../shared/utils/cn';
import type { Language, Member, Slide } from '../../types/home.types';

interface HeroSlideContentProps {
  slide: Slide;
  member: Member;
  isHeroLcp: boolean;
  isEager: boolean;
  language: Language;
  isRtl: boolean;
  counter: { current: string; count: string };
}

export function HeroSlideContent({
  slide,
  member,
  isHeroLcp,
  isEager,
  language,
  isRtl,
  counter,
}: HeroSlideContentProps) {
  const heroPortraitSrc = isHeroLcp ? '/images/hero-sara-480.webp' : member.avatarUrl;
  const heroPortraitSrcSet = isHeroLcp
    ? '/images/hero-sara-480.webp 480w, /images/hero-sara-640.webp 640w'
    : member.avatarThumbUrl
      ? `${member.avatarThumbUrl} 192w, ${member.avatarUrl} 640w`
      : undefined;

  return (
    <div className="relative grid grid-cols-1 sm:grid-cols-12 items-stretch">
      <div className="relative sm:col-span-6 aspect-[4/3] sm:aspect-auto sm:min-h-[316px] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 bg-[radial-gradient(circle_at_55%_35%,rgba(255,106,0,0.3),transparent_65%)]"
        />
        <img
          src={heroPortraitSrc}
          srcSet={heroPortraitSrcSet}
          sizes="(max-width: 640px) 90vw, 300px"
          width={isHeroLcp ? 480 : 640}
          height={isHeroLcp ? 480 : 640}
          alt={member.avatarAlt[language]}
          loading={isEager ? 'eager' : 'lazy'}
          fetchPriority={isHeroLcp ? 'high' : 'auto'}
          decoding={isHeroLcp ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-top [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)] sm:[mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent',
            isRtl
              ? 'sm:bg-gradient-to-l sm:from-transparent sm:via-transparent sm:to-[#070707]'
              : 'sm:bg-gradient-to-r sm:from-transparent sm:via-transparent sm:to-[#070707]',
          )}
        />
      </div>

      <div className="relative z-20 sm:col-span-6 flex flex-col justify-between p-5 sm:p-6 text-[#FFFFFF]">
        <div aria-live="polite" aria-atomic="true">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#FFB347] truncate">
              {slide.eyebrow[language]}
            </span>
            <span
              dir="ltr"
              className="font-mono-tabular text-xs text-neutral-400 whitespace-nowrap shrink-0"
            >
              {counter.current} / {counter.count}
            </span>
          </div>

          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
            {member.name[language]}
          </h2>
          <p className="mt-0.5 text-xs font-semibold text-[#FF8A1F]">
            {member.role[language]}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[#E5E5E5]">
            {slide.caption[language]}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-x-3 gap-y-2 border-t border-white/10 pt-3.5">
          <div className="shrink-0">
            <p
              dir="ltr"
              className="w-fit font-display font-mono-tabular text-xl font-bold text-white whitespace-nowrap"
            >
              {slide.metricValue}
            </p>
            <p className="text-xs text-[#A1A1AA] whitespace-nowrap">
              {slide.metricLabel[language]}
            </p>
          </div>

          <span className="text-end text-[11px] leading-snug text-neutral-400">
            {member.focusArea[language]}
          </span>
        </div>
      </div>
    </div>
  );
}
