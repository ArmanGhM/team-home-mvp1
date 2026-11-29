import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_ITEMS } from '../data/navigation';
import { useActiveSection } from '../hooks/useActiveSection';
import { useLanguage } from '../hooks/useLanguage';
import { useScrollDirection } from '../hooks/useScrollDirection';
import { useTheme } from '../hooks/useTheme';
import type { NavItem, SectionKey } from '../types';
import { cn } from '../utils/cn';
import { scrollToPageTop, scrollToSection } from '../utils/scroll';
import { Button } from '../components/Button';
import { Container } from '../components/Container';
import { PrismLogo } from '../components/PrismLogo';
import { ScrollProgress } from '../components/ScrollProgress';

function mapSectionToNavKey(section: SectionKey): NavItem['key'] {
  if (section === 'about' || section === 'home') {
    return 'home';
  }
  return section;
}

export function Navbar() {
  const { progress, direction: scrollDir, isScrolled, isCompact } = useScrollDirection();
  const { isDark, toggleTheme } = useTheme();
  const { language, direction: pageDirection, isRtl, t, toggleLanguage } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeSection = useActiveSection(true);
  const activeNavKey = mapSectionToNavKey(activeSection);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleAnchorClick = (
    sectionId: SectionKey,
    event: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    if (sectionId === 'home') {
      scrollToPageTop();
      return;
    }
    scrollToSection(sectionId);
  };

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        isScrolled || mobileOpen
          ? 'bg-[var(--bg-glass)] backdrop-blur-[20px] border-b border-[#FF6A00]/20 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.7)]'
          : 'bg-transparent border-b border-transparent',
      )}
    >
      <Container>
        <div
          className={cn(
            'flex items-center justify-between gap-4 md:gap-8 transition-[height] duration-300 ease-out',
            isCompact && !mobileOpen ? 'h-14 md:h-16' : 'h-16 md:h-20',
          )}
        >
          <a
            href="#home"
            aria-label="PRISM4 Home"
            onClick={(e) => handleAnchorClick('home', e)}
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6A00]"
          >
            <PrismLogo />
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const active = activeNavKey === item.key;
              const label = t.nav[item.key];
              return (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(item.sectionId, e)}
                  aria-current={active ? 'location' : undefined}
                  className={cn(
                    'relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0',
                    active
                      ? 'text-[#FF8A1F] drop-shadow-[0_0_10px_rgba(255,106,0,0.4)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  )}
                >
                  <span>{label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#FF6A00] to-[#FFB347] transition-transform duration-200 shadow-[0_0_8px_rgba(255,106,0,0.65)]',
                      pageDirection === 'rtl' ? 'origin-right' : 'origin-left',
                      active ? 'scale-x-100' : 'scale-x-0',
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? t.nav.switchToLight : t.nav.switchToDark}
              title={isDark ? t.nav.switchToLight : t.nav.switchToDark}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 text-[var(--text-secondary)] transition-colors hover:border-[#FF6A00]/55 hover:text-[var(--text-primary)] cursor-pointer"
            >
              {isDark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t.nav.switchLanguage}
              title={t.nav.switchLanguage}
              className="inline-flex h-10 items-center justify-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-3 text-xs font-bold tracking-wide text-[var(--text-primary)] transition-colors hover:border-[#FF6A00]/55 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className={language === 'fa' ? 'text-[#FF6A00]' : 'text-[var(--text-muted)]'}>
                FA
              </span>
              <span aria-hidden="true" className="text-[var(--border-strong)]">
                /
              </span>
              <span className={language === 'en' ? 'text-[#FF6A00]' : 'text-[var(--text-muted)]'}>
                EN
              </span>
            </button>

            <div className="hidden lg:block">
              <Button
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                size="sm"
                variant="primary"
              >
                <span>{t.nav.joinTeam}</span>
                <ArrowIcon size={14} aria-hidden="true" />
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 text-[var(--text-primary)] cursor-pointer"
            >
              {mobileOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Fixed 2px Scroll Progress Border directly underneath Header */}
      <ScrollProgress
        progress={progress}
        direction={scrollDir}
        activeSection={activeSection}
        pageDirection={pageDirection}
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-main)] px-4 pb-6 pt-4 shadow-2xl"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = activeNavKey === item.key;
                return (
                  <a
                    key={item.key}
                    href={item.href}
                    onClick={(e) => handleAnchorClick(item.sectionId, e)}
                    className={cn(
                      'flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors',
                      active
                        ? 'bg-[var(--accent-orange-soft)] text-[#FF6A00]'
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
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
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
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
