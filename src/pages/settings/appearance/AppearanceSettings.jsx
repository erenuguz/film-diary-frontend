import Button from '@/components/ui/button/Button';
import {useAppearance} from '@/features/settings/appearance/AppearanceContext';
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
                    <label className="settings-spoiler-preference"><input type="checkbox" checked={settings.hideEpisodeSpoilers !== false} disabled={saving} onChange={event=>save({hideEpisodeSpoilers:event.target.checked})}/> İzlemediğim bölümlerin adını ve görsellerini gizle</label>
                    {saving && <p role="status">Kaydediliyor…</p>}
                    {error && <p role="alert">{error}</p>}
                </>
            )}
        </SettingsSection>
    );
}
