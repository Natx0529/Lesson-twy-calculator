(function initTheme() {
    const root = document.documentElement;
    const toggleButton = document.getElementById('themeToggle');
    if (!toggleButton) return;

    const icon = document.getElementById('themeToggleIcon');
    const text = document.getElementById('themeToggleText');

    function setTheme(theme) {
        if (theme === 'dark') {
            root.setAttribute('data-theme', 'dark');
        } else {
            root.removeAttribute('data-theme');
        }

        const isDark = root.getAttribute('data-theme') === 'dark';
        if (icon) icon.textContent = isDark ? '☀️' : '🌙';
        if (text) text.textContent = isDark ? 'Светлая' : 'Тёмная';
        toggleButton.setAttribute(
            'aria-label',
            isDark ? 'Переключить на светлую тему' : 'Переключить на тёмную тему'
        );
    }

    const saved = localStorage.getItem('theme');
    setTheme(saved === 'dark' ? 'dark' : 'light');

    toggleButton.addEventListener('click', function () {
        const isDark = root.getAttribute('data-theme') === 'dark';
        const next = isDark ? 'light' : 'dark';
        localStorage.setItem('theme', next);
        setTheme(next);
    });
})();
