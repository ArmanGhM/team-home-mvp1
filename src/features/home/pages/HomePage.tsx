import { lazy, Suspense, useCallback, useState } from 'react';
import { HeroSection } from '../components/HeroSection';
import type { HomePreviewItem } from '../components/HomePreviewModal';
import type { Article, Member, Project } from '../../../shared/types';

const AboutSection = lazy(() =>
  import('../components/AboutSection').then((m) => ({ default: m.AboutSection })),
);
const TeamPreviewSection = lazy(() =>
  import('../components/TeamPreviewSection').then((m) => ({ default: m.TeamPreviewSection })),
);
const ProjectsPreviewSection = lazy(() =>
  import('../components/ProjectsPreviewSection').then((m) => ({ default: m.ProjectsPreviewSection })),
);
const BlogPreviewSection = lazy(() =>
  import('../components/BlogPreviewSection').then((m) => ({ default: m.BlogPreviewSection })),
);
const ContactSection = lazy(() =>
  import('../components/ContactSection').then((m) => ({ default: m.ContactSection })),
);
const HomePreviewModal = lazy(() =>
  import('../components/HomePreviewModal').then((m) => ({ default: m.HomePreviewModal })),
);

function SectionPlaceholder({ id }: { id: string }) {
  return (
    <div
      id={id}
      aria-hidden="true"
      className="min-h-[420px] border-t border-[var(--border-subtle)] bg-[var(--bg-main)]"
    />
  );
}

export function HomePage() {
  const [previewItem, setPreviewItem] = useState<HomePreviewItem>(null);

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
    <>
      <HeroSection />
      <Suspense fallback={<SectionPlaceholder id="about" />}>
        <AboutSection />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder id="team" />}>
        <TeamPreviewSection onSelectMember={handleSelectMember} />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder id="projects" />}>
        <ProjectsPreviewSection onSelectProject={handleSelectProject} />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder id="blog" />}>
        <BlogPreviewSection onSelectArticle={handleSelectArticle} />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder id="contact" />}>
        <ContactSection />
      </Suspense>
      {previewItem && (
        <Suspense fallback={null}>
          <HomePreviewModal item={previewItem} onClose={handleCloseModal} />
        </Suspense>
      )}
    </>
  );
}
