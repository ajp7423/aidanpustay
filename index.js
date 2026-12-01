const themeToggle = document.querySelector('#theme-toggle');
const themeKey = 'portfolio-theme';

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeToggle.setAttribute('aria-pressed', String(theme === 'light'));
}

let savedTheme;
try {
    savedTheme = localStorage.getItem(themeKey);
} catch {
    // The toggle still works when storage is unavailable.
}

applyTheme(savedTheme === 'light' ? 'light' : 'dark');
themeToggle.hidden = false;

themeToggle.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(theme);

    try {
        localStorage.setItem(themeKey, theme);
    } catch {
        // Keep the selected theme for the current page.
    }
});
