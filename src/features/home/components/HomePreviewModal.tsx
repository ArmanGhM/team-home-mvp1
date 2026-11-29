import { useEffect, useRef } from 'react';
import { ArrowUpRight, Github, Linkedin, X } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { useLanguage } from '../../../shared/hooks/useLanguage';
import type { Article, Member, Project } from '../../../shared/types';
import { Button } from '../../../shared/components/Button';

export type HomePreviewItem =
  | { kind: 'member'; data: Member }
  | { kind: 'project'; data: Project }
  | { kind: 'article'; data: Article }
  | null;

interface HomePreviewModalProps {
  item: HomePreviewItem;
  onClose: () => void;
}

export function HomePreviewModal({ item, onClose }: HomePreviewModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const { language, t } = useLanguage();

  useEffect(() => {
    if (!item) {
      return;
    }

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  const closeAriaLabel =
    item?.kind === 'member'
      ? t.team.closeModal
      : item?.kind === 'project'
        ? t.projects.closeModal
        : t.blog.closeModal;

  return (
    <AnimatePresence>
      {item && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="home-preview-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <m.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              {item.kind === 'member' && (
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={item.data.avatarThumbUrl ?? item.data.avatarUrl}
                    width={192}
                    height={192}
                    decoding="async"
                    alt={item.data.avatarAlt[language]}
                    referrerPolicy="no-referrer"
                    className="h-14 w-14 shrink-0 rounded-xl object-cover object-top border border-[var(--border-subtle)]"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#FF6A00] truncate">
                      {item.data.role[language]}
                    </p>
                    <h2
                      id="home-preview-modal-title"
                      className="font-display text-xl font-bold text-[var(--text-primary)] truncate"
                    >
                      {item.data.name[language]}
                    </h2>
                  </div>
                </div>
              )}

              {item.kind === 'project' && (
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                    <span className="font-semibold text-[#FF6A00]">
                      {item.data.category[language]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{item.data.year}</span>
                  </div>
                  <h2
                    id="home-preview-modal-title"
                    className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]"
                  >
                    {item.data.title}
                  </h2>
                </div>
              )}

              {item.kind === 'article' && (
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                    <span className="font-semibold text-[#FF6A00]">
                      {item.data.category[language]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={item.data.dateTime} className="font-mono-tabular">
                      {item.data.publishedAt[language]}
                    </time>
                    <span aria-hidden="true">·</span>
                    <span>{item.data.readTime[language]}</span>
                  </div>
                  <h2
                    id="home-preview-modal-title"
                    className="mt-1 font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-snug"
                  >
                    {item.data.title[language]}
                  </h2>
                </div>
              )}

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={closeAriaLabel}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[#FF6A00]/60 hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {item.kind === 'member' && (
              <div className="mt-5 space-y-4">
                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {item.data.shortBio[language]}
                </p>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
                  <p className="text-[11px] font-medium text-[var(--text-muted)]">
                    {t.team.modalFocusLabel}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    {item.data.focusArea[language]}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-2">
                    {item.data.socials.github && (
                      <Button
                        href={item.data.socials.github}
                        target="_blank"
                        rel="noreferrer"
                        variant="outline"
                        size="sm"
                      >
                        <Github size={14} aria-hidden="true" />
                        <span>GitHub</span>
                      </Button>
                    )}
                    {item.data.socials.linkedin && (
                      <Button
                        href={item.data.socials.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        variant="outline"
                        size="sm"
                      >
                        <Linkedin size={14} aria-hidden="true" />
                        <span>LinkedIn</span>
                      </Button>
                    )}
                  </div>
                  <Button variant="ghost" size="sm" onClick={onClose}>
                    {t.storyModal.closeButton}
                  </Button>
                </div>
              </div>
            )}

            {item.kind === 'project' && (
              <div className="mt-5 space-y-4">
                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {item.data.description[language]}
                </p>
                <div>
                  <p className="text-xs font-medium text-[var(--text-muted)] mb-2">
                    {t.projects.stackLabel}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.data.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <Button variant="ghost" size="sm" onClick={onClose}>
                    {t.storyModal.closeButton}
                  </Button>
                  {item.data.repoUrl && (
                    <Button
                      href={item.data.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      variant="primary"
                      size="sm"
                    >
                      <span>{t.projects.repoLabel}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Button>
                  )}
                </div>
              </div>
            )}

            {item.kind === 'article' && (
              <div className="mt-5 space-y-4">
                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {item.data.excerpt[language]}
                </p>
                <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                  <div className="text-xs text-[var(--text-muted)]">
                    <span className="font-semibold text-[var(--text-primary)]">
                      {item.data.authorName[language]}
                    </span>{' '}
                    · {item.data.authorRole[language]}
                  </div>
                  <Button variant="primary" size="sm" onClick={onClose}>
                    {t.storyModal.closeButton}
                  </Button>
                </div>
              </div>
            )}
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
