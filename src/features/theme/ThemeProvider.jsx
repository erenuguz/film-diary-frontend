import {useEffect, useState} from 'react';
import {useAppearance} from '@/features/settings/appearance/AppearanceContext';
import {ThemeContext} from './ThemeContext';
import {applyTheme} from './themePreference';

export default function ThemeProvider({children}) {
    const appearance = useAppearance();
    const [guestTheme, setGuestTheme] = useState('light');
    const preference = appearance.status === 'guest' ? guestTheme : appearance.settings.theme;

    function changePreference(value) {
        if (appearance.status === 'guest') setGuestTheme(value);
        else appearance.save({theme: value});
    }

    useEffect(() => {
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
