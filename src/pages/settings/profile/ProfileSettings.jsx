import {useContext,useEffect,useMemo,useState} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import {FavoritesContext} from '@/features/favorites/FavoritesContext';
import {getProfile,saveProfile,saveAvatar,removeAvatar,profileHref} from '@/features/profiles/api/profilesApi';
import {useCollectionMediaDetails} from '@/pages/collection/components/collection-media/hooks/useCollectionMediaDetails';
import Button from '@/components/ui/button/Button';
import Textarea from '@/components/ui/input/Textarea';
import SettingsSection from '../components/settings-section/SettingsSection';
const keyOf=item=>item.mediaType+':'+item.tmdbId;
function EditProfile({profile}) {
    const {favorites}=useContext(FavoritesContext);
    const [bio,setBio]=useState(profile.biography);
    const [featured,setFeatured]=useState(profile.featured);
    const [limit,setLimit]=useState(24);
    const [file,setFile]=useState(null);
    const [remove,setRemove]=useState(false);
    const [pending,setPending]=useState(false);
    const [notice,setNotice]=useState('');
    const [error,setError]=useState('');
    const requested=useMemo(()=>favorites.slice(0,limit),[favorites,limit]);
    const {items}=useCollectionMediaDetails(requested);
    const chosen=new Set(featured.map(keyOf));
    async function save(event) {
        event.preventDefault();if(pending)return;
        setPending(true);setError('');setNotice('');
        try {await saveProfile({biography:bio,featured});if(file)await saveAvatar(file);else if(remove)await removeAvatar();setNotice('Profil güncellendi.');}
        catch(failure){setError(failure.message||'Profil kaydedilemedi.');}
        finally{setPending(false);}
    }
    return <form className="privacy-settings" onSubmit={save}>
        <label>Hakkımda</label><Textarea aria-label="Hakkımda" maxLength={250} rows={3} value={bio} onChange={event=>setBio(event.target.value)}/>
        <label>Profil fotoğrafı (PNG veya JPEG)<input type="file" accept="image/png,image/jpeg" onChange={event=>{setFile(event.target.files[0]||null);setRemove(false);}}/></label>
        {profile.hasAvatar&&<label><input type="checkbox" checked={remove} onChange={event=>{setRemove(event.target.checked);setFile(null);}}/>Fotoğrafı kaldır</label>}
        <h2>Öne çıkan favoriler ({featured.length}/4)</h2>
        <p>Seçtiğin içerikler profilinde herkese açık olur.</p>
        {featured.map(item=><Button key={keyOf(item)} size="small" variant="secondary" onClick={()=>setFeatured(old=>old.filter(x=>keyOf(x)!==keyOf(item)))}>Seçimi kaldır · {item.mediaType} #{item.tmdbId}</Button>)}
        <div className="profile-settings__choices">{items.map(item=><label key={keyOf(item)}><input type="checkbox" checked={chosen.has(keyOf(item))} disabled={!chosen.has(keyOf(item))&&featured.length>=4} onChange={event=>setFeatured(old=>event.target.checked?[...old,{mediaType:item.mediaType,tmdbId:item.tmdbId}]:old.filter(x=>keyOf(x)!==keyOf(item)))}/>{item.content?.title||'İçerik #'+item.tmdbId}</label>)}</div>
        {limit<favorites.length&&<Button variant="secondary" onClick={()=>setLimit(v=>v+24)}>Daha fazla yükle</Button>}
        <Button type="submit" loading={pending}>Kaydet</Button>
        {notice&&<p role="status">{notice}</p>}{error&&<p role="alert">{error}</p>}
        <Button href={profileHref(profile.username)} variant="secondary">Profilimi gör</Button>
    </form>;
}
export default function ProfileSettings() {
    const {user}=useContext(AuthContext);
    const [snapshot,setSnapshot]=useState(null);
    const username=user?.username;
    useEffect(()=>{if(!username)return;const controller=new AbortController();getProfile(username,controller.signal).then(data=>{if(!controller.signal.aborted)setSnapshot({username,data});},error=>{if(!controller.signal.aborted)setSnapshot({username,error});});return()=>controller.abort();},[username]);
    const current=snapshot?.username===username?snapshot:null;
    return <SettingsSection title="Profil">{current?.data?<EditProfile key={username} profile={current.data}/>:current?.error?<p role="alert">Profil yüklenemedi.</p>:<p role="status">Profil yükleniyor…</p>}</SettingsSection>;
}
