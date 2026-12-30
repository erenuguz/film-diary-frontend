import {useContext, useState} from 'react';
import Button from '@/components/ui/button/Button';
import {AuthContext} from '@/features/auth/AuthContext';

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
            <h2 id="session-settings-title">Oturum</h2>
            <div className="settings-section__session">
                <p>Bu cihazdaki oturumunu sonlandırabilirsin.</p>
                <Button variant="secondary" onClick={handleSignOut} disabled={pending}>
                    {pending ? 'Çıkış yapılıyor…' : 'Çıkış Yap'}
                </Button>
                {error && <p role="alert">{error}</p>}
            </div>
        </section>
    );
}
