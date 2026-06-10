const themeToggle = document.getElementById('themeToggle');
const rootElement = document.documentElement;
const themeLabel = themeToggle.querySelector('.toggle-label');

const getStoredTheme = () => localStorage.getItem('campusgpt-theme');
const applyTheme = (theme) => {
  if (theme === 'dark') {
    rootElement.classList.add('theme-dark');
    themeLabel.textContent = 'Dark Mode';
    themeToggle.querySelector('.toggle-icon').textContent = '☾';
  } else {
    rootElement.classList.remove('theme-dark');
    themeLabel.textContent = 'Light Mode';
    themeToggle.querySelector('.toggle-icon').textContent = '☀';
  }
};

const setTheme = (theme) => {
  applyTheme(theme);
  localStorage.setItem('campusgpt-theme', theme);
};

const initTheme = () => {
  const savedTheme = getStoredTheme();
  if (savedTheme) {
    applyTheme(savedTheme);
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }
};

themeToggle.addEventListener('click', () => {
  const isDark = rootElement.classList.contains('theme-dark');
  setTheme(isDark ? 'light' : 'dark');
});

initTheme();
