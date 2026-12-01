import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { HeroSection } from '../components/hero/HeroSection';
import { SiteHeader } from '../components/layout/SiteHeader';
import { useLanguage } from '../hooks/useLanguage';
import type { Article, HomePreviewItem, Member, Project } from '../types/home.types';
import { scrollToSection } from '../utils/scroll';

const HomeBelowFold = lazy(() =>
  import('../components/sections/HomeBelowFold').then((m) => ({ default: m.HomeBelowFold })),
);
const HomePreviewModal = lazy(() =>
  import('../components/sections/HomePreviewModal').then((m) => ({ default: m.HomePreviewModal })),
);

function BelowFoldFallback() {
  return (
    <>
      <div
        id="about"
        className="min-h-[540px] border-t border-[var(--border-subtle)] bg-[var(--bg-main)] scroll-mt-16 md:scroll-mt-20"
      />
      <div
        id="team"
        className="min-h-[560px] border-t border-[var(--border-subtle)] bg-[var(--bg-main)] scroll-mt-16 md:scroll-mt-20"
      />
      <div
        id="projects"
        className="min-h-[600px] border-t border-[var(--border-subtle)] bg-[var(--bg-main)] scroll-mt-16 md:scroll-mt-20"
      />
      <div
        id="blog"
        className="min-h-[540px] border-t border-[var(--border-subtle)] bg-[var(--bg-main)] scroll-mt-16 md:scroll-mt-20"
      />
      <div
        id="contact"
        className="min-h-[580px] border-t border-[var(--border-subtle)] bg-[var(--bg-main)] scroll-mt-16 md:scroll-mt-20"
      />
      <div className="min-h-[210px] border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]" />
    </>
  );
}

export function HomePage() {
  const { t } = useLanguage();
  const [previewItem, setPreviewItem] = useState<HomePreviewItem>(null);

  useEffect(() => {
    const scrollFromHash = () => {
      const targetId = window.location.hash.replace(/^#/, '');
      if (targetId) {
        scrollToSection(targetId);
      }
    };

    scrollFromHash();
    window.addEventListener('hashchange', scrollFromHash);
    return () => window.removeEventListener('hashchange', scrollFromHash);
  }, []);

  const handleSelectMember = useCallback(
    (member: Member) => setPreviewItem({ kind: 'member', data: member }),
    [],
  );
  const handleSelectProject = useCallback(
    (project: Project) => setPreviewItem({ kind: 'project', data: project }),
    [],
  );
  const handleSelectArticle = useCallback(
    (article: Article) => setPreviewItem({ kind: 'article', data: article }),
    [],
  );
  const handleCloseModal = useCallback(() => setPreviewItem(null), []);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-primary)] selection:bg-[#FF6A00] selection:text-[#0A0A0A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[60] focus:rounded-full focus:bg-[#FF6A00] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0A0A0A]"
      >
        {t.skipToContent}
      </a>

      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <HeroSection />

        <Suspense fallback={<BelowFoldFallback />}>
          <HomeBelowFold
            onSelectMember={handleSelectMember}
            onSelectProject={handleSelectProject}
            onSelectArticle={handleSelectArticle}
          />
        </Suspense>
      </main>

      {previewItem && (
        <Suspense fallback={null}>
          <HomePreviewModal item={previewItem} onClose={handleCloseModal} />
        </Suspense>
      )}
    </div>
  );
}
