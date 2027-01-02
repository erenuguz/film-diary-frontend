import {useSyncExternalStore} from 'react';
import {useTheme} from '../../useTheme';
import './ThemeToggle.css';

function subscribeSystemTheme(onChange) {
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
}

function getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export default function ThemeToggle() {
    const {preference, changePreference, disabled, error} = useTheme();
    const systemIsDark = useSyncExternalStore(
        subscribeSystemTheme,
        getSystemTheme,
        () => false
    );

    const isDark =
        preference === 'system' ? systemIsDark : preference === 'dark';
    const label = isDark ? 'Açık temaya geç' : 'Koyu temaya geç';

    return (
        <button
            type="button"
            className="theme-toggle"
            aria-label={label}
            title={error || label}
            disabled={disabled}
            onClick={() => changePreference(isDark ? 'light' : 'dark')}
        >
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
            >
                {isDark ? (
                    <>
                        <circle cx="12" cy="12" r="4" />
                        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                    </>
                ) : (
                    <path d="M20.9 13.2A9 9 0 0 1 10.8 3.1 9 9 0 1 0 20.9 13.2Z" />
                )}
            </svg>
        </button>
    );
}
