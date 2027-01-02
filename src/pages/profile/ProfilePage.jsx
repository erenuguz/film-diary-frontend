import {useContext,useEffect,useState} from 'react';
import {useParams,Link} from 'react-router';
import {AuthContext} from '@/features/auth/AuthContext';
import ProfileAvatar from '@/features/auth/components/profile-avatar/ProfileAvatar';
import {getProfile} from '@/features/profiles/api/profilesApi';
import {useCollectionMediaDetails} from '@/pages/collection/components/collection-media/hooks/useCollectionMediaDetails';
import Button from '@/components/ui/button/Button';
import ErrorState from '@/components/ui/error-state/ErrorState';
import Skeleton from '@/components/ui/skeleton/Skeleton';
import FallbackImage from '@/components/ui/fallback-image/FallbackImage';
import './ProfilePage.css';

function Shelf({title,entries}) {
    const {items} = useCollectionMediaDetails(entries);
    if(!entries.length)return null;
    return <section className="public-profile__shelf"><h2>{title}</h2><div className="public-profile__cards">
        {items.map(item=><Link key={item.mediaType+':'+item.tmdbId} to={`/${item.mediaType==='movie'?'movies':'series'}/${item.tmdbId}`}>
            <FallbackImage src={item.content?.posterUrl} alt="" kind={item.mediaType==='movie'?'film':'tv'} loading="lazy"/><span>{item.content?.title||(item.failed?'İçerik bulunamadı':'Yükleniyor…')}</span></Link>)}
    </div></section>;
}

export default function ProfilePage() {
    const {username}=useParams();
    const {sessionKey}=useContext(AuthContext);
    const [attempt,setAttempt]=useState(0);
    const [snapshot,setSnapshot]=useState(null);
    useEffect(()=>{
        const controller=new AbortController();
        getProfile(username,controller.signal).then(data=>{if(!controller.signal.aborted)setSnapshot({username,attempt,sessionKey,data});},error=>{if(!controller.signal.aborted)setSnapshot({username,attempt,sessionKey,error});});
        return ()=>controller.abort();
    },[username,attempt,sessionKey]);
    const current=snapshot?.username===username&&snapshot.attempt===attempt&&snapshot.sessionKey===sessionKey?snapshot:null;
    if(!current)return <section className="public-profile"><Skeleton variant="text" count={3}/></section>;
    if(current.error)return <section className="public-profile"><ErrorState title={current.error.status===404?'Profil bulunamadı':'Profil yüklenemedi'} onRetry={()=>setAttempt(v=>v+1)}/></section>;
    const p=current.data;
    const count=p.ratingCounts?.reduce((sum,r)=>sum+r.count,0)||0;
    const mean=count?p.ratingCounts.reduce((sum,r)=>sum+r.score*r.count,0)/count:null;
    const max=Math.max(1,...(p.ratingCounts||[]).map(r=>r.count));
    return <section className="public-profile">
        <header className="public-profile__header"><ProfileAvatar displayName={p.displayName} username={p.username} hasAvatar={p.hasAvatar}/><div><h1>{p.displayName}</h1><p>@{p.username}</p><small>{new Intl.DateTimeFormat('tr-TR',{month:'long',year:'numeric'}).format(new Date(p.createdAt))} tarihinden beri üye</small></div>
            {p.ownProfile&&<Button href="/settings/profile" variant="secondary">Profili düzenle</Button>}</header>
        {p.biography&&<p>{p.biography}</p>}
        <div className="public-profile__stats">{[[p.watchedMovies,'İzlenen film'],[p.watchedEpisodes,'İzlenen bölüm'],[p.favoriteCount,'Favori'],[p.commentCount,'Yorum'],[mean?.toFixed(1),'Ortalama puan']].filter(([v])=>v!=null).map(([v,label])=><div key={label}><strong>{v}</strong><span>{label}</span></div>)}</div>
        {p.ownProfile&&<div className="public-profile__actions"><Button href="/my" variant="secondary">Kütüphanem</Button><Button href="/settings/privacy" variant="secondary">Gizlilik ayarları</Button></div>}
        <Shelf title="Öne çıkan favoriler" entries={p.featured}/>
        {count>0&&<section className="public-profile__shelf"><h2>Puan dağılımı</h2><div className="public-profile__ratings">{Array.from({length:10},(_,i)=>i+1).map(score=>{const n=p.ratingCounts.find(r=>r.score===score)?.count||0;return <div key={score} aria-label={score+' puan: '+n}><span>{n}</span><div style={{height:`${n/max*100}px`}}/><small>{score}</small></div>;})}</div></section>}
        {p.favorites&&<Shelf title="Favoriler" entries={p.favorites}/>}
        {p.watched&&<Shelf title="İzlenen filmler" entries={p.watched}/>}
        {p.watchlist&&<Shelf title="İzleme listesi" entries={p.watchlist}/>}
    </section>;
}
