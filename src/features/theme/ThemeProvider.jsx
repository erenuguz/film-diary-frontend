import {useCallback, useEffect, useMemo, useState} from 'react';
import {ThemeContext} from './ThemeContext';
import {
    applyTheme,
    readThemePreference,
    themeStorageKey,
} from './themePreference';

export default function ThemeProvider({children}) {
    const [preference, setPreference] = useState(readThemePreference);

    const changePreference = useCallback((value) => {
        if (!['light', 'dark', 'system'].includes(value)) return;

        applyTheme(value);
        setPreference(value);

        try {
            localStorage.setItem(themeStorageKey, value);
        } catch {
            return;
        }
    }, []);

    useEffect(() => {
        applyTheme(preference);

        const media = window.matchMedia('(prefers-color-scheme: dark)');
        const syncSystem = () => {
            if (preference === 'system') applyTheme(preference);
        };

        media.addEventListener('change', syncSystem);
        return () => media.removeEventListener('change', syncSystem);
    }, [preference]);

    useEffect(() => {
        const syncStorage = (event) => {
            if (event.key === themeStorageKey || event.key === null) {
                const next = readThemePreference();
                applyTheme(next);
                setPreference(next);
            }
        };

        window.addEventListener('storage', syncStorage);
        return () => window.removeEventListener('storage', syncStorage);
    }, []);

    const value = useMemo(
        () => ({preference, changePreference}),
        [preference, changePreference]
    );

    return (
        <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
    );
}
