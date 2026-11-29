import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { NAV_ITEMS } from '../data/navigation';
import { useLanguage } from '../hooks/useLanguage';
import { scrollToPageTop, scrollToSection } from '../utils/scroll';
import { Container } from '../components/Container';
import { PrismLogo } from '../components/PrismLogo';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <Container className="py-12 md:py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#home"
              aria-label="PRISM4 Home"
              onClick={(event) => {
                event.preventDefault();
                scrollToPageTop();
              }}
            >
              <PrismLogo />
            </a>
            <p className="mt-2.5 text-sm text-[var(--text-secondary)]">{t.footer.tagline}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={(event) => {
                  event.preventDefault();
                  if (item.sectionId === 'home') {
                    scrollToPageTop();
                    return;
                  }
                  scrollToSection(item.sectionId);
                }}
                className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[#FF8A1F] whitespace-nowrap"
              >
                {t.nav[item.key]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="https://github.com/prism4-studio"
              target="_blank"
              rel="noreferrer"
              aria-label="PRISM4 on GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[#FF6A00]/60 hover:text-[#FF6A00]"
            >
              <Github size={17} aria-hidden="true" />
            </a>
            <a
              href="https://linkedin.com/company/prism4-studio"
              target="_blank"
              rel="noreferrer"
              aria-label="PRISM4 on LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[#FF6A00]/60 hover:text-[#FF6A00]"
            >
              <Linkedin size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[var(--text-muted)]">{t.footer.copyright}</p>

          <button
            type="button"
            onClick={scrollToPageTop}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[#FF6A00] cursor-pointer"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </Container>
    </footer>
  );
}
