import { useState } from 'react';
import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { cn } from '../../../../shared/utils/cn';
import { useLanguage } from '../../hooks/useLanguage';
import { useTilt3D } from '../../hooks/usePointerEffects';
import type { Member } from '../../types/home.types';

interface MemberCardProps {
  member: Member;
  onInspect?: (member: Member) => void;
  className?: string;
}

export function MemberCard({ member, onInspect, className }: MemberCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const { language, t } = useLanguage();
  const tilt = useTilt3D<HTMLDivElement>(2.8);

  const name = member.name[language];
  const role = member.role[language];
  const specialty = member.specialty[language];
  const shortBio = member.shortBio[language];
  const avatarAlt = member.avatarAlt[language];

  return (
    <div
      ref={tilt.ref}
      style={tilt.style}
      onMouseEnter={tilt.onMouseEnter}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      className={cn('h-full', className)}
    >
      <article
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-[transform,border-color,box-shadow] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:border-[#FF6A00]/75 hover:shadow-[0_22px_50px_-18px_rgba(255,106,0,0.42)] shadow-[var(--shadow-card)]"
      >
        <div className="relative aspect-[4/3.6] w-full overflow-hidden bg-[#0E0E0E]">
          {!imgFailed ? (
            <img
              src={member.avatarUrl}
              srcSet={
                member.avatarThumbUrl
                  ? `${member.avatarThumbUrl} 192w, ${member.avatarUrl} 640w`
                  : undefined
              }
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 24vw"
              width={640}
              height={640}
              alt={avatarAlt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#FF6A00]/15 font-display text-3xl font-bold text-[#FF6A00]">
              {name
                .split(' ')
                .map((part) => part[0])
                .join('')}
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(circle at 80% 18%, rgba(255,106,0,0.34), transparent 55%), linear-gradient(180deg, transparent 45%, rgba(255,106,0,0.16) 100%)',
            }}
          />

          <button
            type="button"
            onClick={() => onInspect?.(member)}
            aria-label={`${t.team.detailsAriaPrefix} ${name}`}
            className="absolute top-3.5 end-3.5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition-all duration-200 group-hover:border-[#FF6A00] group-hover:bg-[#FF6A00] group-hover:text-[#0A0A0A] cursor-pointer"
          >
            <ArrowUpRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>

          <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-neutral-100 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF6A00]" aria-hidden="true" />
              {specialty}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <h3 className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)] truncate">
              {name}
            </h3>
            <p className="mt-0.5 text-xs font-semibold text-[#C84C00] dark:text-[#FF7A1A] truncate">
              {role}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-2">
              {shortBio}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5">
            <div className="flex items-center gap-2">
              {member.socials.github && (
                <a
                  href={member.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${name} GitHub`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-transparent text-[var(--text-muted)] transition-colors hover:border-[var(--border-subtle)] hover:bg-[var(--bg-elevated)] hover:text-[#FF8A1F]"
                >
                  <Github size={16} aria-hidden="true" />
                </a>
              )}
              {member.socials.linkedin && (
                <a
                  href={member.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${name} LinkedIn`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-transparent text-[var(--text-muted)] transition-colors hover:border-[var(--border-subtle)] hover:bg-[var(--bg-elevated)] hover:text-[#FF8A1F]"
                >
                  <Linkedin size={16} aria-hidden="true" />
                </a>
              )}
            </div>

            <span className="font-mono-tabular text-[11px] font-medium text-[var(--text-muted)] transition-colors group-hover:text-[#FF8A1F]">
              PRISM4
            </span>
          </div>
        </div>
      </article>
    </div>
  );
}
