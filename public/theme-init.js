(() => {
    let preference = 'light';
    try {
        const stored = localStorage.getItem('film-diary-theme');
        if (['light', 'dark', 'system'].includes(stored)) preference = stored;
    } catch {
        preference = 'light';
    }
    const theme =
        preference === 'system'
            ? window.matchMedia('(prefers-color-scheme: dark)').matches
                ? 'dark'
                : 'light'
            : preference;
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
})();
