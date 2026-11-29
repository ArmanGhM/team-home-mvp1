import { TEAM_MEMBERS } from '../../../shared/data/team';
import { useLanguage } from '../../../shared/hooks/useLanguage';
import type { Member } from '../../../shared/types';
import { scrollToSection } from '../../../shared/utils/scroll';
import { Container } from '../../../shared/components/Container';
import { MemberCard } from '../../../shared/components/MemberCard';
import { Reveal } from '../../../shared/components/Reveal';
import { Section } from '../../../shared/components/Section';
import { SectionHeader } from '../../../shared/components/SectionHeader';

interface TeamPreviewSectionProps {
  onSelectMember: (member: Member) => void;
}

export function TeamPreviewSection({ onSelectMember }: TeamPreviewSectionProps) {
  const { t } = useLanguage();

  return (
    <Section id="team" tone="default" ariaLabelledBy="team-heading">
      {/* Subtle Geometric Grid & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 prism-grid-bg opacity-45 dark:opacity-35 [mask-image:radial-gradient(ellipse_at_50%_40%,black_30%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 end-[6%] h-[420px] w-[420px] rounded-full opacity-55 dark:opacity-85"
        style={{
          background:
            'radial-gradient(circle, rgba(255,106,0,0.22) 0%, rgba(255,179,71,0.06) 46%, transparent 70%)',
        }}
      />

      <Container className="relative z-10">
        <Reveal>
          <SectionHeader
            kicker={t.team.kicker}
            headingId="team-heading"
            title={
              <>
                {t.team.titlePart1}
                <span className="text-gradient-orange text-gradient-orange-glow">
                  {t.team.titleHighlight1}
                </span>
                {t.team.titleConnector}
                <span className="text-gradient-orange text-gradient-orange-glow">
                  {t.team.titleHighlight2}
                </span>
                .
              </>
            }
            actionLabel={t.team.viewAll}
            onActionClick={() => scrollToSection('home')}
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <MemberCard
                key={member.id}
                member={member}
                onInspect={onSelectMember}
              />
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
