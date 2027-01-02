import {useEffect,useState} from 'react';
import Button from '@/components/ui/button/Button';
import Input from '@/components/ui/input/Input';
import PasswordInput from '@/components/ui/input/PasswordInput';
import {getEmailStatus,requestEmailVerification} from '@/features/settings/api/settingsApi';

export default function EmailSettings({email}) {
    const [snapshot,setSnapshot]=useState(null);
    const [attempt,setAttempt]=useState(0);
    const [pending,setPending]=useState(false);
    const [notice,setNotice]=useState('');
    const [error,setError]=useState('');
    useEffect(()=>{
        const controller=new AbortController();
        getEmailStatus(controller.signal).then(data=>{if(!controller.signal.aborted)setSnapshot({email,data});},()=>{if(!controller.signal.aborted)setSnapshot({email,failed:true});});
        return()=>controller.abort();
    },[email,attempt]);
    const current=snapshot?.email===email?snapshot:null;
    async function submit(event){
        event.preventDefault();if(pending)return;
        const form=event.currentTarget;
        const data=new FormData(form);
        setPending(true);setNotice('');setError('');
        try {
            await requestEmailVerification({targetEmail:data.get('targetEmail'),password:data.get('password')});
            form.reset();
            setNotice('Doğrulama bağlantısı isteğin alındı. E-postanı ve spam klasörünü kontrol et. Bağlantı 30 dakika geçerli.');
        } catch(failure){setError(failure.message||'Doğrulama bağlantısı istenemedi.');}
        finally{setPending(false);}
    }
    return <div className="settings-section__session">
        <h2>E-posta doğrulama</h2>
        {!current?<p role="status">Doğrulama durumu yükleniyor…</p>:current.failed?<Button variant="secondary" onClick={()=>setAttempt(v=>v+1)}>Durumu tekrar yükle</Button>:<p>{current.data.verified?'E-posta adresin doğrulandı.':'E-posta adresin henüz doğrulanmadı.'}</p>}
        <p>Mevcut adresini doğrulayabilir veya yeni adresine bağlantı isteyebilirsin. Yeni adres onaylanana kadar mevcut adresin değişmez.</p>
        <form className="privacy-settings" onSubmit={submit}>
            <label>Doğrulanacak e-posta<Input type="email" name="targetEmail" defaultValue={email} required maxLength={254} disabled={pending}/></label>
            <label>Mevcut parola<PasswordInput name="password" autoComplete="current-password" required maxLength={128} disabled={pending}/></label>
            <Button type="submit" loading={pending}>Doğrulama bağlantısı iste</Button>
            {notice&&<p role="status">{notice}</p>}{error&&<p role="alert">{error}</p>}
        </form>
    </div>;
}
