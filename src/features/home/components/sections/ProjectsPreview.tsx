import { useState } from 'react';
import { PROJECTS_DATA } from '../../data/projects';
import { useLanguage } from '../../hooks/useLanguage';
import type { Project } from '../../types/home.types';
import { Container } from '../ui/Container';
import { ProjectCard } from '../ui/ProjectCard';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

interface ProjectsPreviewProps {
  onSelectProject: (project: Project) => void;
}

export function ProjectsPreview({ onSelectProject }: ProjectsPreviewProps) {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);

  const [featuredProject, secondProject, thirdProject, fourthProject] = PROJECTS_DATA;

  return (
    <Section id="projects" tone="secondary" ariaLabelledBy="projects-heading">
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

            {showAll && fourthProject && (
              <div className="lg:col-span-12">
                <ProjectCard
                  project={fourthProject}
                  layout="compact"
                  onInspect={onSelectProject}
                />
              </div>
            )}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
