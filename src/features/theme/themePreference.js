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
    let theme = preference;

    if (preference === 'system') {
        const prefersDark = window.matchMedia(
            '(prefers-color-scheme: dark)'
        ).matches;
        theme = prefersDark ? 'dark' : 'light';
    }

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
