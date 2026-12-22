  const THEME_KEY = 'craft_theme';
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark', isDark);
    const btn = document.getElementById('themeBtn');
    if (btn) {
      btn.textContent = isDark ? '☀️ Пергамент' : '🌙 Тёмная';
      btn.title = isDark ? 'Включить светлую тему' : 'Включить тёмную тему';
    }
  }

  function initThemeToggle() {
    const topMain = document.querySelector('.topbar-main');
    const helpBtn = document.getElementById('helpBtn');
    if (topMain && helpBtn && !document.getElementById('themeBtn')) {
      const actions = document.createElement('div');
      actions.className = 'topbar-actions';
      const themeBtn = document.createElement('button');
      themeBtn.id = 'themeBtn';
      themeBtn.className = 'btn btn-ghost';
      themeBtn.type = 'button';
      helpBtn.parentNode.insertBefore(actions, helpBtn);
      actions.appendChild(themeBtn);
      actions.appendChild(helpBtn);
      themeBtn.addEventListener('click', () => {
        const next = document.body.classList.contains('dark') ? 'light' : 'dark';
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      });
    }
    const savedTheme = localStorage.getItem(THEME_KEY) ||
      (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(savedTheme);
  }
  initThemeToggle();