import React, { useEffect } from 'react';
import { useBuilderStore } from '../store/useBuilderStore';

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const config = useBuilderStore((state) => state.config);
  const theme = config?.theme;

  useEffect(() => {
    // Prevent crashes if theme or colors are missing
    if (!theme) return;

    const colors = theme.colors || {
      primary: '#000000',
      secondary: '#666666',
      background: '#ffffff',
      textPrimary: '#000000',
      textSecondary: '#666666',
      accent: '#000000'
    };

    const fonts = theme.fonts || {
      heading: 'serif',
      body: 'sans-serif',
      accent: 'cursive'
    };

    const root = document.documentElement;

    // Inject Color Variables
    root.style.setProperty('--theme-primary', colors.primary);
    root.style.setProperty('--theme-secondary', colors.secondary);
    root.style.setProperty('--theme-background', colors.background);
    root.style.setProperty('--theme-text-primary', colors.textPrimary);
    root.style.setProperty('--theme-text-secondary', colors.textSecondary);
    root.style.setProperty('--theme-accent', colors.accent);

    // Inject Font Variables
    root.style.setProperty('--theme-font-heading', fonts.heading);
    root.style.setProperty('--theme-font-body', fonts.body);
    root.style.setProperty('--theme-font-accent', fonts.accent);

  }, [theme]);

  return (
    <div className="min-h-screen bg-brand-background text-brand-text-primary font-brand-body transition-colors duration-500">
      {children}
    </div>
  );
};
