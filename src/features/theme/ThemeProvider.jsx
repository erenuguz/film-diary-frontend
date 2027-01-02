import {useLayoutEffect, useState} from 'react';
import {useAppearance} from '@/features/settings/appearance/AppearanceContext';
import {ThemeContext} from './ThemeContext';
import {applyTheme, readStoredTheme, storeTheme} from './themePreference';

export default function ThemeProvider({children}) {
    const appearance = useAppearance();
    const [guestTheme, setGuestTheme] = useState(readStoredTheme);
    const preference = appearance.status === 'ready' ? appearance.settings.theme : guestTheme;

    function changePreference(value) {
        if (appearance.status === 'guest') {
            setGuestTheme(value);
            storeTheme(value);
        }
        else appearance.save({theme: value});
    }

    useLayoutEffect(() => {
        applyTheme(preference);

        const media = window.matchMedia('(prefers-color-scheme: dark)');
        const syncSystem = () => {
            if (preference === 'system') applyTheme(preference);
        };

        media.addEventListener('change', syncSystem);
        return () => media.removeEventListener('change', syncSystem);
    }, [preference]);

    return (
        <ThemeContext.Provider value={{
            preference,
            changePreference,
            disabled: appearance.saving || !['guest', 'ready'].includes(appearance.status),
            error: appearance.error,
        }}>
            {children}
        </ThemeContext.Provider>
    );
}
