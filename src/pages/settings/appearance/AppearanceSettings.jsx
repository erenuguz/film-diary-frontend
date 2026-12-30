import Button from '@/components/ui/button/Button';
import {useAppearance} from '@/features/settings/appearance/AppearanceContext';
import SettingsOptions from '../components/settings-options/SettingsOptions';
import SettingsSection from '../components/settings-section/SettingsSection';
import AppearanceChoices from './components/AppearanceChoices';

const groups = [
    {
        name: 'theme',
        label: 'Tema',
        options: [
            {value: 'light', label: 'Açık'},
            {value: 'dark', label: 'Koyu'},
            {value: 'system', label: 'Sistem ayarı'},
        ],
    },
    {
        name: 'discoverView',
        label: 'Keşfet varsayılan görünümü',
        options: [
            {value: 'grid', label: 'Izgara'},
            {value: 'list', label: 'Liste'},
        ],
    },
    {
        name: 'posterSize',
        label: 'Keşfet ve koleksiyon afiş boyutu',
        options: [
            {value: 'small', label: 'Küçük'},
            {value: 'medium', label: 'Orta'},
            {value: 'large', label: 'Büyük'},
        ],
    },
];

const motionOptions = [
    {label: 'Azaltılmış hareket', description: 'Afiş büyümesi ve sayfa geçişleri gibi animasyonları azalt.'},
];

export default function AppearanceSettings() {
    const {settings, status, saving, error, save, retry} = useAppearance();

    return (
        <SettingsSection title="Görünüm">
            {status === 'loading' && <p role="status">Tercihler yükleniyor…</p>}
            {status === 'error' && (
                <div className="settings-section__session">
                    <p role="alert">Tercihler yüklenemedi.</p>
                    <Button variant="secondary" onClick={retry}>Tekrar dene</Button>
                </div>
            )}
            {status === 'ready' && (
                <>
                    <p className="settings-section__note">Seçimlerin hesabına otomatik kaydedilir.</p>
                    <fieldset className="settings-section__preferences" disabled={saving} aria-label="Görünüm tercihleri">
                        {groups.map((group) => (
                            <AppearanceChoices
                                key={group.name}
                                {...group}
                                value={settings[group.name]}
                                onChoose={(name, value) => save({[name]: value})}
                            />
                        ))}
                    </fieldset>
                    {saving && <p role="status">Kaydediliyor…</p>}
                    {error && <p role="alert">{error}</p>}
                </>
            )}
            <SettingsOptions title="Animasyonlar" options={motionOptions} />
        </SettingsSection>
    );
}
