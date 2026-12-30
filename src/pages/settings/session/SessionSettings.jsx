import {useContext, useState} from 'react';
import Button from '@/components/ui/button/Button';
import {AuthContext} from '@/features/auth/AuthContext';
import SettingsOptions from '../components/settings-options/SettingsOptions';

const sessionOptions = [
    {label: 'Açık oturumlar', description: 'Hesabının açık olduğu diğer cihazları ve tarayıcıları gör.', action: 'Oturumları gör'},
    {label: 'Tüm cihazlardan çıkış', description: 'Bu hesapla açık olan tüm oturumları sonlandır.', action: 'Tümünden çık'},
];

export default function SessionSettings() {
    const {signOut} = useContext(AuthContext);
    const [pending, setPending] = useState(false);
    const [error, setError] = useState('');

    async function handleSignOut() {
        setError('');
        setPending(true);

        try {
            await signOut();
        } catch {
            setError('Çıkış yapılamadı. Lütfen tekrar dene.');
            setPending(false);
        }
    }

    return (
        <section className="settings-section" aria-labelledby="session-settings-title">
            <h1 id="session-settings-title">Oturum</h1>
            <div className="settings-section__session">
                <p>Bu cihazdaki oturumunu sonlandırabilirsin.</p>
                <Button variant="secondary" onClick={handleSignOut} disabled={pending}>
                    {pending ? 'Çıkış yapılıyor…' : 'Çıkış Yap'}
                </Button>
                {error && <p role="alert">{error}</p>}
            </div>
            <p className="settings-section__note">Diğer cihazları yönetme seçenekleri henüz kullanıma açık değil.</p>
            <SettingsOptions title="Diğer cihazlar" options={sessionOptions} />
        </section>
    );
}
