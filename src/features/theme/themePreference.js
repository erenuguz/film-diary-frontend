let transitionTimer;

export const themeStorageKey = 'film-diary-theme';

export function readThemePreference() {
    try {
        const value = localStorage.getItem(themeStorageKey);
        if (['light', 'dark', 'system'].includes(value)) return value;
    } catch {
        return 'light';
    }
    return 'light';
}

export function applyTheme(preference) {
    const theme =
        preference === 'system'
            ? window.matchMedia('(prefers-color-scheme: dark)').matches
                ? 'dark'
                : 'light'
            : preference;
    const root = document.documentElement;
    const changing = root.dataset.theme && root.dataset.theme !== theme;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (changing) {
        clearTimeout(transitionTimer);
        delete root.dataset.themeTransition;

        if (!reduceMotion) {
            root.dataset.themeTransition = 'true';
            const duration = getComputedStyle(root).getPropertyValue('--duration-theme').trim();
            const milliseconds = Number.parseFloat(duration) * (duration.endsWith('ms') ? 1 : 1000);
            transitionTimer = window.setTimeout(() => {
                delete root.dataset.themeTransition;
            }, Number.isFinite(milliseconds) ? milliseconds : 0);
        }
    }

    root.dataset.theme = theme;
    root.style.colorScheme = theme;
}
