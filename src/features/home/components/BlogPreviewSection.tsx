import { useState } from 'react';
import { ARTICLES_DATA } from '../../../shared/data/articles';
import { useLanguage } from '../../../shared/hooks/useLanguage';
import type { Article } from '../../../shared/types';
import { cn } from '../../../shared/utils/cn';
import { ArticleCard } from '../../../shared/components/ArticleCard';
import { Container } from '../../../shared/components/Container';
import { Reveal } from '../../../shared/components/Reveal';
import { Section } from '../../../shared/components/Section';
import { SectionHeader } from '../../../shared/components/SectionHeader';

interface BlogPreviewSectionProps {
  onSelectArticle: (article: Article) => void;
}

export function BlogPreviewSection({ onSelectArticle }: BlogPreviewSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const { t } = useLanguage();
  const visibleArticles = showAll ? ARTICLES_DATA : ARTICLES_DATA.slice(0, 3);

  return (
    <Section id="blog" tone="default" ariaLabelledBy="blog-heading">
      {/* Subtle Dark Glass Elements & Warm Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 start-[12%] h-88 w-88 rounded-full opacity-55 dark:opacity-80"
        style={{
          background:
            'radial-gradient(circle, rgba(255,106,0,0.2) 0%, transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute end-10 top-14 hidden h-28 w-28 rotate-12 rounded-2xl glass-surface opacity-40 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 start-12 hidden h-16 w-16 clip-prism-diamond border border-[#FF6A00]/25 bg-[#FF6A00]/8 backdrop-blur-sm lg:block"
      />

      <Container className="relative z-10">
        <Reveal>
          <SectionHeader
            kicker={t.blog.kicker}
            headingId="blog-heading"
            title={t.blog.title}
            actionLabel={showAll ? t.blog.showLess : t.blog.viewAll}
            onActionClick={() => setShowAll((prev) => !prev)}
          />

          <div
            className={cn(
              'grid grid-cols-1 gap-6',
              showAll ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3',
            )}
          >
            {visibleArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                onRead={onSelectArticle}
              />
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
