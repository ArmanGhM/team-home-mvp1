import { ArrowLeft, ArrowRight } from 'lucide-react';
import { m, useReducedMotion } from 'motion/react';
import { useLanguage } from '../hooks/useLanguage';
import type { Article } from '../types';
import { cn } from '../utils/cn';
import { ArticleVisual } from './VisualArtwork';

interface ArticleCardProps {
  article: Article;
  onRead?: (article: Article) => void;
  className?: string;
}

export function ArticleCard({ article, onRead, className }: ArticleCardProps) {
  const { language, isRtl, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const title = article.title[language];

  return (
    <m.article
      whileHover={prefersReduced ? undefined : { y: -6 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-all duration-300 hover:border-[#FF6A00]/75 hover:shadow-[0_22px_48px_-18px_rgba(255,106,0,0.38)] shadow-[var(--shadow-card)]',
        className,
      )}
    >
      <div className="relative overflow-hidden">
        <ArticleVisual
          kind={article.visualKind}
          title={title}
          imageUrl={article.imageUrl}
          imageThumbUrl={article.imageThumbUrl}
          imageAlt={article.imageAlt[language]}
          className="aspect-[16/10] w-full"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'linear-gradient(135deg, rgba(255,106,0,0.26) 0%, rgba(255,179,71,0.1) 52%, transparent 100%)',
          }}
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
            <span className="font-semibold text-[#FF6A00]">{article.category[language]}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.dateTime} className="font-mono-tabular">
              {article.publishedAt[language]}
            </time>
            <span aria-hidden="true">·</span>
            <span>{article.readTime[language]}</span>
          </div>

          <h3 className="mt-2.5 font-display text-lg font-bold tracking-tight text-[var(--text-primary)] leading-snug transition-colors group-hover:text-[var(--text-primary)]">
            {title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-2">
            {article.excerpt[language]}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
          <span className="text-xs font-medium text-[var(--text-muted)]">
            {t.blog.byPrefix} {article.authorName[language]}
          </span>

          <button
            type="button"
            onClick={() => onRead?.(article)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF6A00] transition-colors hover:text-[#FFB347] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.blog.readMore}</span>
            {isRtl ? (
              <ArrowLeft
                size={14}
                className="transition-transform duration-200 group-hover:-translate-x-1.5"
                aria-hidden="true"
              />
            ) : (
              <ArrowRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>
    </m.article>
  );
}
