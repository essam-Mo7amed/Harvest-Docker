(() => {
  const STORAGE_KEY = 'harvestTheme';
  const isTheme = (value) => value === 'light' || value === 'dark';

  const getInitialTheme = () => {
    try {
      const savedTheme = localStorage.getItem(STORAGE_KEY);
      if (isTheme(savedTheme)) return savedTheme;
    } catch {
      // Storage can be unavailable in private or restricted browsing contexts.
    }

    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const updateToggle = (theme) => {
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      const darkMode = theme === 'dark';
      const label = darkMode ? 'Switch to light mode' : 'Switch to dark mode';
      const icon = button.querySelector('[data-theme-icon]');
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
      button.setAttribute('aria-pressed', String(darkMode));
      if (icon) {
        icon.classList.toggle('fa-sun', darkMode);
        icon.classList.toggle('fa-moon', !darkMode);
      }
    });
  };

  const applyTheme = (theme, persist = false) => {
    const nextTheme = isTheme(theme) ? theme : 'light';
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.style.colorScheme = nextTheme;
    updateToggle(nextTheme);
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, nextTheme);
      } catch {
        // The current page still changes theme if storage is unavailable.
      }
    }
  };

  // This script is loaded in the document head, so the saved theme is applied
  // before page styles paint and users do not see a light-mode flash.
  applyTheme(getInitialTheme());

  document.addEventListener('DOMContentLoaded', () => updateToggle(document.documentElement.dataset.theme));
  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-theme-toggle]')) {
      applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);
    }
  });

  window.HarvestTheme = {
    get: () => document.documentElement.dataset.theme || 'light',
    set: (theme) => applyTheme(theme, true),
    toggle: () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true)
  };
})();
