import { useLanguage } from '../../hooks/useLanguage';

export function LanguageToggle() {
  const { language, t, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={`FA / EN — ${t.nav.switchLanguage}`}
      title={t.nav.switchLanguage}
      className="inline-flex h-11 items-center justify-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-3 sm:px-3.5 text-xs font-bold tracking-wide text-[var(--text-primary)] transition-colors hover:border-[#FF6A00]/55 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6A00]"
    >
      <span className={language === 'fa' ? 'text-[#C84C00] dark:text-[#FF7A1A]' : 'text-[var(--text-muted)]'}>
        FA
      </span>
      <span aria-hidden="true" className="text-[var(--border-strong)]">
        /
      </span>
      <span className={language === 'en' ? 'text-[#C84C00] dark:text-[#FF7A1A]' : 'text-[var(--text-muted)]'}>
        EN
      </span>
    </button>
  );
}
