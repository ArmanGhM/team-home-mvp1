import { useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '../../../../shared/utils/cn';
import { HOME_NAV_ITEMS } from '../../data/navigation';
import { useLanguage } from '../../hooks/useLanguage';
import type { SectionKey } from '../../types/home.types';
import { scrollToSection } from '../../utils/scroll';
import { Button } from '../ui/Button';

interface MobileMenuProps {
  open: boolean;
  activeSection: SectionKey;
  onClose: () => void;
}

export function MobileMenu({ open, activeSection, onClose }: MobileMenuProps) {
  const { isRtl, t } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    if (!open) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      id="mobile-navigation-drawer"
      className="hero-entrance lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-main)] px-4 pb-6 pt-4 shadow-2xl"
    >
      <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
        {HOME_NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.sectionId;
          return (
            <a
              key={item.key}
              href={item.href}
              aria-current={isActive ? 'location' : undefined}
              onClick={(event) => {
                event.preventDefault();
                onClose();
                scrollToSection(item.sectionId);
              }}
              className={cn(
                'flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors',
                isActive
                  ? 'bg-[var(--accent-orange-soft)] text-[#C84C00] dark:text-[#FF8A1F]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]',
              )}
            >
              <span>{t.nav[item.key]}</span>
              <ArrowIcon size={15} aria-hidden="true" />
            </a>
          );
        })}
      </nav>

      <div className="mt-4 pt-4 border-t border-[var(--border-subtle)]">
        <Button
          href="#contact"
          onClick={(event) => {
            event.preventDefault();
            onClose();
            scrollToSection('contact');
          }}
          size="md"
          variant="primary"
          className="w-full"
        >
          <span>{t.nav.joinTeam}</span>
          <ArrowIcon size={16} aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
