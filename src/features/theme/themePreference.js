const storageKey = 'film-diary-theme';
const validPreferences = ['light', 'dark', 'system'];

export function readStoredTheme() {
    try {
        const value = localStorage.getItem(storageKey);
        return validPreferences.includes(value) ? value : 'system';
    } catch {
        return 'system';
    }
}

export function storeTheme(preference) {
    if (!validPreferences.includes(preference)) return;
    try {
        localStorage.setItem(storageKey, preference);
    } catch {
        // Theme remains usable when browser storage is unavailable.
    }
}

let resetFrame;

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
