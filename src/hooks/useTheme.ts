import { useEffect } from 'react';

export type ThemeMode = 'dark';

/**
 * Enforces DaniPih Studio's permanent Monolithic Digital Studio dark monochrome theme.
 */
export function useTheme() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('dark');
    root.style.colorScheme = 'dark';

    const themeColorMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]'
    );
    if (themeColorMeta) {
      themeColorMeta.content = '#0B0B0B';
    }
  }, []);

  return {
    theme: 'dark' as ThemeMode,
  };
}
