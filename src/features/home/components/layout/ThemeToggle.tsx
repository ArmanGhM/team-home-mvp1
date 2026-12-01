import { Moon, Sun } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTheme } from '../../hooks/useTheme';
import { IconButton } from '../ui/IconButton';

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const label = isDark ? t.nav.switchToLight : t.nav.switchToDark;

  return (
    <IconButton
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      variant="surface"
    >
      {isDark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
    </IconButton>
  );
}
