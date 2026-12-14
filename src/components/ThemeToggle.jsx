import { useEffect, useState } from 'react';

function initialTheme() {
  try {
    const saved = localStorage.getItem('medisphere-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch { /* Theme still works if browser storage is unavailable. */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try { localStorage.setItem('medisphere-theme', theme); } catch { /* Keep the current theme for this session. */ }
  }, [theme]);

  const dark = theme === 'dark';
  return <button className="theme-toggle" type="button" onClick={() => setTheme(dark ? 'light' : 'dark')} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
    <span aria-hidden="true">{dark ? '☀' : '☾'}</span>
  </button>;
}
