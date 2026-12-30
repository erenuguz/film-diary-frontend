import {useTheme} from '@/features/theme/useTheme';
import SettingsOptions from '../components/settings-options/SettingsOptions';

const displayOptions = [
    {label: 'Afiş boyutu', description: 'Keşfet ve koleksiyon ekranlarında daha küçük veya daha büyük afişler kullan.', action: 'Seç'},
    {label: 'Varsayılan kart görünümü', description: 'Keşfet açıldığında ızgara veya liste görünümünü kullan.', action: 'Seç'},
    {label: 'Azaltılmış hareket', description: 'Afiş büyümesi ve sayfa geçişleri gibi animasyonları azalt.'},
];

const themes = [
    {value: 'light', label: 'Açık'},
    {value: 'dark', label: 'Koyu'},
    {value: 'system', label: 'Sistem ayarı'},
];

export default function AppearanceSettings() {
    const {preference, changePreference} = useTheme();

    return (
        <section className="settings-section" aria-labelledby="appearance-settings-title">
            <h1 id="appearance-settings-title">Görünüm</h1>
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
            <p className="settings-section__note">Aşağıdaki görünüm seçenekleri henüz kullanıma açık değil.</p>
            <SettingsOptions title="Kartlar ve animasyonlar" options={displayOptions} />
        </section>
    );
}
