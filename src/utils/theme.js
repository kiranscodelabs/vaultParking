export const THEMES = {
  // 💎 THE "STEALTH PREMIUM" (Zinc, Glass, and Depth)
  stealth: {
    primary: '#ffffff',       // Stark white for CTA buttons
    hover: '#e4e4e7',         // Zinc-200
    bg: '#09090b',            // Zinc-950 (Better than pure black for depth)
    surface: '#18181b',       // Zinc-900 (Cards)
    text: '#fafafa',          // Zinc-50
    accent: '#3f3f46'         // Zinc-600 (Muted borders)
  },
  // ... keep others
};

export const applyTheme = (themeKey) => {
  const theme = THEMES[themeKey] || THEMES.stealth;
  const root = document.documentElement;

  root.style.setProperty('--color-brand', theme.primary);
  root.style.setProperty('--color-brand-hover', theme.hover);
  root.style.setProperty('--color-bg-main', theme.bg);
  root.style.setProperty('--color-surface', theme.surface);
  root.style.setProperty('--color-text-base', theme.text);
  root.style.setProperty('--color-accent', theme.accent);
  
  localStorage.setItem('app-theme', themeKey);
};