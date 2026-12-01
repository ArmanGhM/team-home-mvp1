import type { ReactNode } from 'react';
import { LanguageProvider } from '../../features/home/providers/LanguageProvider';
import { ThemeProvider } from '../../features/home/providers/ThemeProvider';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <LanguageProvider>{children}</LanguageProvider>
    </ThemeProvider>
  );
}
