import { cn } from '../../../../shared/utils/cn';
import { HOME_NAV_ITEMS } from '../../data/navigation';
import { useLanguage } from '../../hooks/useLanguage';
import type { SectionKey } from '../../types/home.types';
import { scrollToSection } from '../../utils/scroll';

interface NavbarProps {
  activeSection: SectionKey;
}

export function Navbar({ activeSection }: NavbarProps) {
  const { direction, t } = useLanguage();

  return (
    <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-4 xl:gap-7">
      {HOME_NAV_ITEMS.map((item) => {
        const isActive = activeSection === item.sectionId;
        const label = t.nav[item.key];
        return (
          <a
            key={item.key}
            href={item.href}
            aria-current={isActive ? 'location' : undefined}
            onClick={(event) => {
              event.preventDefault();
              scrollToSection(item.sectionId);
            }}
            className={cn(
              'relative py-2.5 text-xs xl:text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0',
              isActive
                ? 'text-[#C84C00] dark:text-[#FF8A1F] drop-shadow-[0_0_12px_rgba(255,106,0,0.35)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
            )}
          >
            <span>{label}</span>
            <span
              aria-hidden="true"
              className={cn(
                'absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#FF6A00] to-[#FFB347] transition-transform duration-200 shadow-[0_0_8px_rgba(255,106,0,0.65)]',
                direction === 'rtl' ? 'origin-right' : 'origin-left',
                isActive ? 'scale-x-100' : 'scale-x-0',
              )}
            />
          </a>
        );
      })}
    </nav>
  );
}
