import { useState } from 'react';
import { PROJECTS_DATA } from '../../../shared/data/projects';
import { useLanguage } from '../../../shared/hooks/useLanguage';
import type { Project } from '../../../shared/types';
import { Container } from '../../../shared/components/Container';
import { ProjectCard } from '../../../shared/components/ProjectCard';
import { Reveal } from '../../../shared/components/Reveal';
import { Section } from '../../../shared/components/Section';
import { SectionHeader } from '../../../shared/components/SectionHeader';

interface ProjectsPreviewSectionProps {
  onSelectProject: (project: Project) => void;
}

export function ProjectsPreviewSection({ onSelectProject }: ProjectsPreviewSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const { t } = useLanguage();

  const [featuredProject, secondProject, thirdProject, ...restProjects] = PROJECTS_DATA;

  return (
    <Section id="projects" tone="secondary" ariaLabelledBy="projects-heading">
      {/* Large Blurred Orange Ambient Glow Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[820px] rounded-full opacity-65 dark:opacity-95"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,106,0,0.24) 0%, rgba(255,138,31,0.08) 46%, transparent 72%)',
        }}
      />

      <Container className="relative z-10">
        <Reveal>
          <SectionHeader
            kicker={t.projects.kicker}
            headingId="projects-heading"
            title={
              <>
                {t.projects.titlePart1}
                <span className="text-gradient-orange text-gradient-orange-glow">
                  {t.projects.titleHighlight}
                </span>
                {t.projects.titlePart2}
              </>
            }
            actionLabel={showAll ? t.projects.showFeatured : t.projects.viewAll}
            onActionClick={() => setShowAll((prev) => !prev)}
          />

          {/* Editorial Asymmetric Horizontal Bento Showcase */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {featuredProject && (
              <div className="lg:col-span-7">
                <ProjectCard
                  project={featuredProject}
                  layout="featured"
                  onInspect={onSelectProject}
                />
              </div>
            )}

            <div className="lg:col-span-5 flex flex-col gap-6">
              {secondProject && (
                <ProjectCard
                  project={secondProject}
                  layout="compact"
                  onInspect={onSelectProject}
                  className="flex-1"
                />
              )}
              {thirdProject && (
                <ProjectCard
                  project={thirdProject}
                  layout="compact"
                  onInspect={onSelectProject}
                  className="flex-1"
                />
              )}
            </div>
          </div>

          {showAll && restProjects.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {restProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  layout="compact"
                  onInspect={onSelectProject}
                />
              ))}
            </div>
          )}
        </Reveal>
      </Container>
    </Section>
  );
}
