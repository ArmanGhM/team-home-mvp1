import { useState } from 'react';
import { ArrowLeft, ArrowRight, Menu, X } from 'lucide-react';
import { cn } from '../../../../shared/utils/cn';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useLanguage } from '../../hooks/useLanguage';
import { useScrolled } from '../../hooks/useScrolled';
import { scrollToPageTop, scrollToSection } from '../../utils/scroll';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { IconButton } from '../ui/IconButton';
import { LanguageToggle } from './LanguageToggle';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';
import { Navbar } from './Navbar';
import { ScrollProgress } from './ScrollProgress';
import { ThemeToggle } from './ThemeToggle';

export function SiteHeader() {
  const isScrolled = useScrolled(20);
  const activeSection = useActiveSection('home');
  const { direction, isRtl, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background,border-color,box-shadow] duration-300',
        isScrolled || mobileOpen
          ? 'header-scrolled-glass'
          : 'bg-transparent border-b border-transparent',
      )}
    >
      <Container>
        <div
          className={cn(
            'flex items-center justify-between gap-3 sm:gap-4 md:gap-6 transition-[height] duration-300 ease-out overflow-visible',
            isScrolled && !mobileOpen ? 'h-14 md:h-16' : 'h-16 md:h-20',
          )}
        >
          <Logo
            href="#home"
            onClick={() => {
              setMobileOpen(false);
              scrollToPageTop();
            }}
          />

          <Navbar activeSection={activeSection} />

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <ThemeToggle />
            <LanguageToggle />

            <div className="hidden lg:block">
              <Button
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection('contact');
                }}
                size="sm"
                variant="primary"
              >
                <span>{t.nav.joinTeam}</span>
                <ArrowIcon size={14} aria-hidden="true" />
              </Button>
            </div>

            <IconButton
              variant="glass"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="lg:hidden"
            >
              {mobileOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </IconButton>
          </div>
        </div>
      </Container>

      <ScrollProgress pageDirection={direction} activeSection={activeSection} />

      <MobileMenu
        open={mobileOpen}
        activeSection={activeSection}
        onClose={() => setMobileOpen(false)}
      />
    </header>
  );
}
