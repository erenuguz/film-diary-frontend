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
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
}
