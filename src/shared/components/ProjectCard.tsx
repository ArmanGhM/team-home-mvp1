import { ArrowUpRight } from 'lucide-react';
import { m, useReducedMotion } from 'motion/react';
import { useLanguage } from '../hooks/useLanguage';
import { useTilt3D } from '../hooks/usePointerEffects';
import type { Project } from '../types';
import { cn } from '../utils/cn';
import { ProjectVisual } from './VisualArtwork';

interface ProjectCardProps {
  project: Project;
  layout?: 'featured' | 'compact' | 'default';
  onInspect?: (project: Project) => void;
  className?: string;
}

export function ProjectCard({
  project,
  layout = 'default',
  onInspect,
  className,
}: ProjectCardProps) {
  const { language } = useLanguage();
  const prefersReduced = useReducedMotion();
  const tilt = useTilt3D<HTMLDivElement>(2.6);

  const isCompact = layout === 'compact';
  const isFeatured = layout === 'featured';

  return (
    <div
      ref={tilt.ref}
      style={tilt.style}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      className={cn('h-full', className)}
    >
      <m.article
        whileHover={prefersReduced ? undefined : { y: -6 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'group relative flex h-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-all duration-300 hover:border-[#FF6A00]/75 hover:shadow-[0_22px_52px_-18px_rgba(255,106,0,0.4)] shadow-[var(--shadow-card)]',
          isCompact ? 'flex-col sm:flex-row' : 'flex-col',
        )}
      >
        {/* Visual Container with Orange Gradient Overlay on Hover */}
        <div
          className={cn(
            'relative overflow-hidden shrink-0',
            isCompact
              ? 'aspect-[16/10] sm:aspect-auto sm:w-44 lg:w-48'
              : isFeatured
                ? 'aspect-[16/10] lg:aspect-[16/10.5] w-full'
                : 'aspect-[16/10] w-full',
          )}
        >
          <ProjectVisual
            kind={project.visualKind}
            title={project.title}
            imageUrl={project.imageUrl}
            imageThumbUrl={project.imageThumbUrl}
            imageAlt={project.imageAlt[language]}
            className="h-full w-full"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                'linear-gradient(135deg, rgba(255,106,0,0.28) 0%, rgba(255,179,71,0.12) 48%, transparent 100%)',
            }}
          />
        </div>

        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <span className="font-semibold text-[#FF6A00]">{project.category[language]}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{project.year}</span>
            </div>

            <h3
              className={cn(
                'mt-2 font-display font-bold tracking-tight text-[var(--text-primary)]',
                isFeatured ? 'text-xl sm:text-2xl' : 'text-lg',
              )}
            >
              {project.title}
            </h3>

            <p
              className={cn(
                'mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]',
                isFeatured ? 'line-clamp-3 max-w-xl' : 'line-clamp-2',
              )}
            >
              {isFeatured ? project.description[language] : project.summary[language]}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)] whitespace-nowrap"
                >
                  {tech}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onInspect?.(project)}
              aria-label={project.title}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-all duration-200 group-hover:border-[#FF6A00] group-hover:bg-[#FF6A00] group-hover:text-[#0A0A0A] cursor-pointer"
            >
              <ArrowUpRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </m.article>
    </div>
  );
}
