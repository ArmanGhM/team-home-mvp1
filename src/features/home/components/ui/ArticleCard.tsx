import { ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '../../../../shared/utils/cn';
import { useLanguage } from '../../hooks/useLanguage';
import type { Article } from '../../types/home.types';
import { ArticleVisual } from './VisualArtwork';

interface ArticleCardProps {
  article: Article;
  onRead?: (article: Article) => void;
  className?: string;
}

export function ArticleCard({ article, onRead, className }: ArticleCardProps) {
  const { language, isRtl, t } = useLanguage();

  const title = article.title[language];

  return (
    <article
      className={cn(
        'group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-[transform,border-color,box-shadow] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#FF6A00]/75 hover:shadow-[0_22px_48px_-18px_rgba(255,106,0,0.38)] shadow-[var(--shadow-card)]',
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
            <span className="font-semibold text-[#C84C00] dark:text-[#FF7A1A]">
              {article.category[language]}
            </span>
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
            className="inline-flex min-h-11 items-center gap-1.5 px-1 text-xs font-semibold text-[#C84C00] dark:text-[#FF7A1A] transition-colors hover:text-[#FF6A00] dark:hover:text-[#FFB347] whitespace-nowrap shrink-0 cursor-pointer"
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
    </article>
  );
}
