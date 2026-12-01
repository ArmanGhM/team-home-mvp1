import type { Article, Member, Project } from '../../types/home.types';
import { SiteFooter } from '../layout/SiteFooter';
import { AboutSection } from './AboutSection';
import { BlogPreview } from './BlogPreview';
import { ContactSection } from './ContactSection';
import { ProjectsPreview } from './ProjectsPreview';
import { TeamPreview } from './TeamPreview';

interface HomeBelowFoldProps {
  onSelectMember: (member: Member) => void;
  onSelectProject: (project: Project) => void;
  onSelectArticle: (article: Article) => void;
}

export function HomeBelowFold({
  onSelectMember,
  onSelectProject,
  onSelectArticle,
}: HomeBelowFoldProps) {
  return (
    <>
      <AboutSection />
      <TeamPreview onSelectMember={onSelectMember} />
      <ProjectsPreview onSelectProject={onSelectProject} />
      <BlogPreview onSelectArticle={onSelectArticle} />
      <ContactSection />
      <SiteFooter />
    </>
  );
}
