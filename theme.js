const readerTheme = (() => {
  const themeKey = 'vfx-reader-theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const valid = (value) => value === 'light' || value === 'dark';
  const query = new URL(location.href).searchParams.get('theme');
  let saved;
  try {
    saved = localStorage.getItem(themeKey);
  } catch {
    // Local file permissions vary by browser.
  }
  let selection = valid(query) ? query : valid(saved) ? saved : null;
  const current = () => selection ?? (system.matches ? 'dark' : 'light');

  function draw() {
    const dark = current() === 'dark';
    document.documentElement.dataset.theme = current();
    const button = document.querySelector('#theme-toggle');
    if (button) {
      button.setAttribute('aria-pressed', String(dark));
    }
  }

  function toggle() {
    selection = current() === 'dark' ? 'light' : 'dark';
    draw();
    try {
      localStorage.setItem(themeKey, selection);
    } catch {
      // The URL can retain the choice when storage is disabled.
    }
    try {
      const url = new URL(location.href);
      url.searchParams.set('theme', selection);
      history.replaceState(null, '', url);
    } catch {
      // Theme changes still work if a file viewer restricts history updates.
    }
  }

  draw();
  document.addEventListener('DOMContentLoaded', () => {
    draw();
    document.querySelector('#theme-toggle').addEventListener('click', toggle);
  });
  system.addEventListener('change', draw);

  return { choice: () => selection };
})();
