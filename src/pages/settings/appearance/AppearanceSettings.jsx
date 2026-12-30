import {useTheme} from '@/features/theme/useTheme';

const themes = [
    {value: 'light', label: 'Açık'},
    {value: 'dark', label: 'Koyu'},
    {value: 'system', label: 'Sistem ayarı'},
];

export default function AppearanceSettings() {
    const {preference, changePreference} = useTheme();

    return (
        <section className="settings-section" aria-labelledby="appearance-settings-title">
            <h2 id="appearance-settings-title">Görünüm</h2>
            <fieldset className="settings-section__choice">
                <legend>Tema</legend>
                <div className="settings-section__theme-options">
                    {themes.map(({label, value}) => (
                        <label key={value}>
                            {label}
                            <input
                                type="radio"
                                name="theme"
                                value={value}
                                checked={preference === value}
                                onChange={() => changePreference(value)}
                            />
                        </label>
                    ))}
                </div>
            </fieldset>
        </section>
    );
}
