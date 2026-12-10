let resetFrame;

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

    if (changing) {
        cancelAnimationFrame(resetFrame);
        root.dataset.themeSwitching = 'true';
    }

    root.dataset.theme = theme;
    root.style.colorScheme = theme;

    if (changing) {
        root.getBoundingClientRect();
        resetFrame = requestAnimationFrame(() => {
            resetFrame = requestAnimationFrame(() => {
                delete root.dataset.themeSwitching;
            });
        });
    }
}
