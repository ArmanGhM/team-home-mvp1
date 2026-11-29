import { useState } from 'react';
import { AboutSection } from '../components/AboutSection';
import { BlogPreviewSection } from '../components/BlogPreviewSection';
import { ContactSection } from '../components/ContactSection';
import { HeroSection } from '../components/HeroSection';
import { HomePreviewModal, type HomePreviewItem } from '../components/HomePreviewModal';
import { ProjectsPreviewSection } from '../components/ProjectsPreviewSection';
import { TeamPreviewSection } from '../components/TeamPreviewSection';

export function HomePage() {
  const [previewItem, setPreviewItem] = useState<HomePreviewItem>(null);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <TeamPreviewSection
        onSelectMember={(member) => setPreviewItem({ kind: 'member', data: member })}
      />
      <ProjectsPreviewSection
        onSelectProject={(project) => setPreviewItem({ kind: 'project', data: project })}
      />
      <BlogPreviewSection
        onSelectArticle={(article) => setPreviewItem({ kind: 'article', data: article })}
      />
      <ContactSection />
      <HomePreviewModal item={previewItem} onClose={() => setPreviewItem(null)} />
    </>
  );
}
