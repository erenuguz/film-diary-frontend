import {useContext,useEffect,useState} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import {confirmEmailVerification} from '@/features/settings/api/settingsApi';
import Button from '@/components/ui/button/Button';
import {useDocumentTitle} from '@/hooks/useDocumentTitle';
import '../AuthPage.css';

export default function EmailConfirmPage(){
    useDocumentTitle('E-posta doğrulama');
    const {user,status,clearSession}=useContext(AuthContext);
    const [token]=useState(()=>new URLSearchParams(window.location.hash.slice(1)).get('token')||'');
    const [pending,setPending]=useState(false);
    const [result,setResult]=useState(null);
    const [error,setError]=useState('');
    useEffect(()=>{if(window.location.hash.startsWith('#token='))window.history.replaceState(window.history.state,'',window.location.pathname+window.location.search);},[]);
    async function confirm(){
        if(pending||!user)return;
        setPending(true);setError('');
        try {
            const data=await confirmEmailVerification(token);
            setResult(data);
            if(data.emailChanged)clearSession();
        } catch(failure){setError(failure.message||'E-posta doğrulanamadı.');}
        finally{setPending(false);}
    }
    return <section className="auth-page"><div className="auth-page__card">
        <h1>E-posta doğrulama</h1>
        {result?<><p role="status">{result.emailChanged?'Yeni e-posta adresin doğrulandı ve değiştirildi. Yeni adresinle yeniden giriş yap.':'E-posta adresin doğrulandı.'}</p>
            {result.emailChanged?<Button popoverTarget="header-login-popover">Giriş yap</Button>:<Button href="/settings/account">Hesap ayarlarına dön</Button>}</>
            :!(/^[A-Za-z0-9_-]{43}$/.test(token))?<><p role="alert">Doğrulama bağlantısı geçersiz.</p><Button href="/settings/account">Yeni bağlantı iste</Button></>
            :status==='loading'?<p role="status">Oturum kontrol ediliyor…</p>:!user?<><p>Bağlantıyı isteyen mevcut hesabınla giriş yap.</p><Button popoverTarget="header-login-popover">Giriş yap</Button></>
            :<><p>Bu hesabın e-posta adresini doğrulamak için işlemi onayla.</p><Button loading={pending} onClick={confirm}>E-posta adresini onayla</Button>{error&&<p role="alert">{error}</p>}</>}
    </div></section>;
}
