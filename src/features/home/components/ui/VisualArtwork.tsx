import { useState } from 'react';
import { cn } from '../../../../shared/utils/cn';
import type { ArticleVisualKind, ProjectVisualKind } from '../../types/home.types';

interface ProjectVisualProps {
  kind: ProjectVisualKind;
  title: string;
  imageUrl?: string;
  imageThumbUrl?: string;
  imageAlt: string;
  className?: string;
}

export function ProjectVisual({
  kind,
  title,
  imageUrl,
  imageThumbUrl,
  imageAlt,
  className,
}: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <div className={cn('relative overflow-hidden bg-[#0E0E0E]', className)}>
        <img
          src={imageUrl}
          srcSet={imageThumbUrl ? `${imageThumbUrl} 480w, ${imageUrl} 840w` : undefined}
          sizes="(max-width: 768px) 92vw, 55vw"
          width={840}
          height={627}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={imageAlt}
      className={cn(
        'relative overflow-hidden bg-[#0D0D0D] border-b border-[var(--border-subtle)] select-none',
        className,
      )}
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            kind === 'devconnect'
              ? 'radial-gradient(circle at 80% 20%, rgba(255,106,0,0.22), transparent 55%), radial-gradient(circle at 15% 85%, rgba(255,138,31,0.14), transparent 50%)'
              : 'radial-gradient(circle at 20% 20%, rgba(255,106,0,0.24), transparent 55%), radial-gradient(circle at 85% 80%, rgba(255,138,31,0.12), transparent 55%)',
        }}
        aria-hidden="true"
      />
      <div aria-hidden="true" className="relative flex h-full w-full items-center justify-center p-4">
        {kind === 'devconnect' ? (
          <div className="w-full max-w-[260px] rounded-xl border border-white/10 bg-[#141414]/95 p-3 shadow-xl transition-transform duration-300 group-hover:scale-[1.03]">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#FF6A00]" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
              </div>
              <span className="font-mono-tabular text-[10px] text-neutral-400">devconnect.app</span>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              <div className="col-span-2 space-y-1.5">
                <div className="h-2.5 w-3/4 rounded bg-white/15" />
                <div className="h-2 w-full rounded bg-white/8" />
                <div className="h-2 w-5/6 rounded bg-white/8" />
                <div className="mt-2 flex gap-1.5">
                  <div className="h-5 w-14 rounded bg-[#FF6A00]/25 border border-[#FF6A00]/40" />
                  <div className="h-5 w-12 rounded bg-white/8" />
                </div>
              </div>
              <div className="space-y-1.5 rounded-lg border border-white/10 bg-black/40 p-2">
                <div className="h-2 w-full rounded bg-[#FF8A1F]/40" />
                <div className="h-2 w-4/5 rounded bg-white/10" />
                <div className="h-2 w-3/5 rounded bg-white/10" />
              </div>
            </div>
          </div>
        ) : kind === 'taskflow' ? (
          <div className="w-full max-w-[260px] rounded-xl border border-white/10 bg-[#141414]/95 p-3 shadow-xl transition-transform duration-300 group-hover:scale-[1.03]">
            <div className="flex items-center justify-between pb-2">
              <span className="text-[11px] font-semibold text-neutral-200">{title}</span>
              <span className="font-mono-tabular text-[10px] text-[#FF8A1F]">Sprint Q4</span>
            </div>
            <div className="space-y-2">
              {[0.88, 0.64, 0.42].map((ratio, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2 rounded-lg border border-white/8 bg-black/35 px-2.5 py-1.5"
                >
                  <div className="h-2 w-24 rounded bg-white/15" />
                  <div className="h-1.5 w-16 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-[#FF6A00]"
                      style={{ width: `${ratio * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="w-full max-w-[260px] rounded-xl border border-white/10 bg-[#141414]/95 p-3 shadow-xl transition-transform duration-300 group-hover:scale-[1.03]">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-mono-tabular text-[10px] text-[#FF8A1F]">prism-tokens.ts</span>
              <span className="font-mono-tabular text-[10px] text-neutral-400">AA+</span>
            </div>
            <div className="mt-2.5 grid grid-cols-4 gap-1.5">
              <div className="h-7 rounded-md bg-[#FF6A00]" />
              <div className="h-7 rounded-md bg-[#FF8A1F]" />
              <div className="h-7 rounded-md bg-[#1F1F1F] border border-white/15" />
              <div className="h-7 rounded-md bg-[#F5F5F5]" />
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <div className="h-5 flex-1 rounded-full bg-[#FF6A00]/20 border border-[#FF6A00]/40" />
              <div className="h-5 flex-1 rounded-full bg-white/8 border border-white/10" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface ArticleVisualProps {
  kind: ArticleVisualKind;
  title: string;
  imageUrl?: string;
  imageThumbUrl?: string;
  imageAlt: string;
  className?: string;
}

export function ArticleVisual({
  kind,
  imageUrl,
  imageThumbUrl,
  imageAlt,
  className,
}: ArticleVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <div className={cn('relative overflow-hidden bg-[#0E0E0E]', className)}>
        <img
          src={imageUrl}
          srcSet={imageThumbUrl ? `${imageThumbUrl} 480w, ${imageUrl} 840w` : undefined}
          sizes="(max-width: 768px) 92vw, 31vw"
          width={840}
          height={627}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={imageAlt}
      className={cn(
        'relative overflow-hidden bg-[#0E0E0E] border-b border-[var(--border-subtle)] select-none',
        className,
      )}
    >
      <div
        className="absolute inset-0 opacity-75"
        style={{
          background:
            kind === 'nextjs'
              ? 'radial-gradient(circle at 85% 25%, rgba(255,106,0,0.22), transparent 55%)'
              : 'radial-gradient(circle at 20% 25%, rgba(255,138,31,0.2), transparent 55%)',
        }}
        aria-hidden="true"
      />
      <div aria-hidden="true" className="relative flex h-full w-full items-center justify-center p-4">
        {kind === 'nextjs' ? (
          <div className="w-full max-w-[270px] rounded-xl border border-white/10 bg-[#131313]/95 p-3 font-mono text-[10px] leading-relaxed text-neutral-300 transition-transform duration-300 group-hover:scale-[1.03]">
            <div className="mb-1.5 flex items-center gap-1.5 text-[9px] text-neutral-500">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF6A00]" />
              <span>HomePage.tsx</span>
            </div>
            <p className="text-[#FF8A1F]">export function HomePage() &#123;</p>
            <p className="pl-3 text-neutral-400">return &lt;main&gt;</p>
            <p className="pl-6 text-neutral-200">&lt;HeroSection id=&quot;home&quot; /&gt;</p>
            <p className="pl-3 text-neutral-400">&lt;/main&gt;;</p>
            <p className="text-[#FF8A1F]">&#125;</p>
          </div>
        ) : (
          <div className="grid w-full max-w-[260px] grid-cols-3 gap-2 transition-transform duration-300 group-hover:scale-[1.03]">
            <div className="col-span-2 rounded-xl border border-white/10 bg-[#151515] p-3">
              <div className="h-3 w-10 rounded bg-[#FF6A00]" />
              <div className="mt-3 h-2 w-full rounded bg-white/15" />
              <div className="mt-1.5 h-2 w-2/3 rounded bg-white/10" />
            </div>
            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#151515] p-2.5">
              <div className="h-6 w-6 rounded-md bg-[#FF6A00]/25 border border-[#FF6A00]/50" />
              <div className="h-2 w-full rounded bg-white/15" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
