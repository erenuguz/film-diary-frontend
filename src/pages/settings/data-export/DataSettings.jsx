import {useContext,useState} from 'react';
import {useNavigate} from 'react-router';
import {AuthContext} from '@/features/auth/AuthContext';
import Modal from '@/components/ui/modal/Modal';
import PasswordInput from '@/components/ui/input/PasswordInput';
import Button from '@/components/ui/button/Button';
import {getAccountExport, deleteAccount} from '@/features/settings/api/settingsApi';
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
    const [open,setOpen] = useState(false);

    return (
        <SettingsSection title="Verilerim">
            <div className="settings-section__session">
                <h2>Verilerimi indir</h2>
                <p>Hesap bilgilerini, görünüm tercihlerini, favorilerini, listelerini, izlediklerini, puanlarını dizi ilerlemelerini, profil ve gizlilik tercihlerini ve yorumlarını JSON olarak indir.</p>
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
            <div className="settings-section__session">
                <h2>Hesabımı sil</h2>
                <p>Hesap ve kişisel kayıtların kalıcı olarak silinir. Daha önce oluşturulmuş moderasyon kayıtları bu işlemle otomatik silinmez.</p>
                <Button variant="danger" onClick={()=>setOpen(true)}>Hesabımı sil</Button>
            </div>
            {open && <DeleteAccountDialog onClose={()=>setOpen(false)}/>}
        </SettingsSection>
    );
}

function DeleteAccountDialog({onClose}) {
    const {clearSession}=useContext(AuthContext);
    const navigate=useNavigate();
    const [password,setPassword]=useState('');
    const [confirmed,setConfirmed]=useState(false);
    const [pending,setPending]=useState(false);
    const [error,setError]=useState('');
    async function submit(event) {
        event.preventDefault();
        if (!confirmed || !password || pending) return;
        setPending(true);setError('');
        try {
            await deleteAccount(password);
            clearSession();
            navigate('/',{replace:true});
        } catch(failure) {
            setError(failure.message || 'Hesap silinemedi.');
            setPending(false);
        }
    }
    return <Modal title="Hesabı kalıcı olarak sil" onClose={onClose} pending={pending}>
        <form className="privacy-settings" onSubmit={submit}>
            <p>Bu işlem geri alınamaz. Önce verilerini indirmek isteyebilirsin.</p>
            <label>Mevcut parolan<PasswordInput value={password} autoComplete="current-password" required maxLength={128} disabled={pending} onChange={event=>setPassword(event.target.value)}/></label>
            <label><input type="checkbox" checked={confirmed} disabled={pending} onChange={event=>setConfirmed(event.target.checked)}/>Hesabımın kalıcı olarak silinmesini istiyorum.</label>
            {error&&<p role="alert">{error}</p>}
            <Button variant="danger" type="submit" disabled={!confirmed||!password} loading={pending}>Hesabımı kalıcı olarak sil</Button>
        </form>
    </Modal>;
}
