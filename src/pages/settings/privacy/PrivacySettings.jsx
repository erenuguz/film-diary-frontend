import {useEffect,useState} from 'react';
import {getPrivacy,savePrivacy} from '@/features/profiles/api/profilesApi';
import Button from '@/components/ui/button/Button';
import SettingsSection from '../components/settings-section/SettingsSection';
const options=[['discoverable','Profilimi kullanıcı aramasında göster'],['showWatched','İzlediğim filmleri göster'],['showFavorites','Favorilerimi göster'],['showRatings','Puan dağılımımı göster'],['showProgress','İzlenen bölüm sayımı göster'],['showWatchlist','İzleme listemi göster']];
export default function PrivacySettings() {
    const [data,setData]=useState(null);
    const [attempt,setAttempt]=useState(0);
    const [error,setError]=useState('');
    const [pending,setPending]=useState(false);
    const [saved,setSaved]=useState(false);
    useEffect(()=>{const controller=new AbortController();getPrivacy(controller.signal).then(value=>{if(!controller.signal.aborted)setData(value);},failure=>{if(!controller.signal.aborted)setError(failure.message);});return()=>controller.abort();},[attempt]);
    async function save(event){event.preventDefault();if(pending)return;setPending(true);setError('');setSaved(false);try{await savePrivacy(data);setSaved(true);}catch(failure){setError(failure.message);}finally{setPending(false);}}
    return <SettingsSection title="Gizlilik"><p>Profil bağlantın herkese açık kalır. Kişisel koleksiyonların yalnızca seçtiğin ölçüde görünür. Öne çıkardığın favoriler herkese açıktır.</p>
        {!data&&(error?<Button variant="secondary" onClick={()=>{setError('');setAttempt(v=>v+1);}}>Tekrar dene</Button>:<p role="status">Tercihler yükleniyor…</p>)}
        {data&&<form onSubmit={save} className="privacy-settings">{options.map(([key,label])=><label key={key}><input type="checkbox" checked={data[key]} onChange={event=>{setData(old=>({...old,[key]:event.target.checked}));setSaved(false);}}/>{label}</label>)}<Button type="submit" loading={pending}>Kaydet</Button>{saved&&<p role="status">Gizlilik tercihlerin kaydedildi.</p>}</form>}
        {error&&<p role="alert">{error}</p>}
    </SettingsSection>;
}
