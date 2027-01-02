import Button from '@/components/ui/button/Button';
import {getAccountExport} from '@/features/settings/api/settingsApi';
import SettingsSection from '../components/settings-section/SettingsSection';
import {useSettingsAction} from '../hooks/useSettingsAction';

async function downloadExport() {
    const data = await getAccountExport();
    const file = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'film-diary-verilerim.json';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function DataSettings() {
    const action = useSettingsAction();

    return (
        <SettingsSection title="Verilerim">
            <div className="settings-section__session">
                <h2>Verilerimi indir</h2>
                <p>Hesap bilgilerini, görünüm tercihlerini, favorilerini, listelerini, izlediklerini, puanlarını ve yorumlarını JSON olarak indir.</p>
                <Button
                    variant="secondary"
                    disabled={action.pending}
                    onClick={() => action.run(downloadExport, 'JSON dosyası indirilmeye hazırlandı.')}
                >
                    {action.pending ? 'Hazırlanıyor…' : 'JSON indir'}
                </Button>
                {action.error && <p role="alert">{action.error}</p>}
                {action.notice && <p role="status">{action.notice}</p>}
            </div>
        </SettingsSection>
    );
}
