// Light / dark theme toggle (saved preference is applied in <head> before paint)
(() => {
  const root = document.documentElement;
  const btn = document.querySelector('.theme-toggle');
  if (!btn) return;

  const getCurrentTheme = () => (root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  const updateLabel = () => {
    const isDark = getCurrentTheme() === 'dark';
    btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  };

  btn.addEventListener('click', () => {
    const nextTheme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
    root.classList.add('theme-anim');
    root.setAttribute('data-theme', nextTheme);

    try {
      localStorage.setItem('theme', nextTheme);
    } catch {
      // Ignore storage errors in private browsing
    }

    updateLabel();
    setTimeout(() => root.classList.remove('theme-anim'), 450);
  });

  updateLabel();
})();