import {useContext,useEffect,useRef,useState} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import {FavoritesContext} from '@/features/favorites/FavoritesContext';
import {WatchlistContext} from '@/features/watchlist/WatchlistContext';
import {WatchedContext} from '@/features/watched/WatchedContext';
import IconButton from '@/components/ui/icon-button/IconButton';
import './PendingMediaActions.css';

export default function PendingMediaActions() {
    const {pendingAction,clearPendingAction,sessionKey}=useContext(AuthContext);
    const favorites=useContext(FavoritesContext);
    const watchlist=useContext(WatchlistContext);
    const watched=useContext(WatchedContext);
    const executing=useRef(null);
    const currentSession=useRef(null);
    const [notice,setNotice]=useState(null);

    useEffect(()=>{currentSession.current=sessionKey;return()=>{currentSession.current=null;};},[sessionKey]);
    useEffect(()=>{
        if(!sessionKey||!pendingAction||executing.current===pendingAction)return;
        const {kind,mediaType,tmdbId}=pendingAction;
        const target=kind==='favorite'?favorites:kind==='watchlist'?watchlist:watched;
        if(target.status!=='ready'&&target.status!=='error')return;
        if(kind==='watched'&&watchlist.status==='loading')return;
        executing.current=pendingAction;
        async function run(){
            try {
                if(target.status==='error')throw new Error('Koleksiyon verileri yüklenemedi. İşlemi tekrar deneyebilirsin.');
                const present=kind==='favorite'?favorites.isFavorite(mediaType,tmdbId):target.hasItem(mediaType,tmdbId);
                if(!present) {
                    const changed=kind==='favorite'?await favorites.setFavorite(mediaType,tmdbId,true):await target.setItem(mediaType,tmdbId,true);
                    if(!changed)throw new Error('İşlem tamamlanamadı. Tekrar deneyebilirsin.');
                    if(kind==='watched')watchlist.removeFromCache(mediaType,tmdbId);
                }
                if(currentSession.current===sessionKey)setNotice({sessionKey,message:kind==='favorite'?'Favorilerine eklendi.':kind==='watchlist'?'İzleme listene eklendi.':'İzlendi olarak işaretlendi.'});
            }catch(failure){
                if(currentSession.current===sessionKey)setNotice({sessionKey,message:failure.message||'İşlem tamamlanamadı.',error:true});
            }finally{clearPendingAction(pendingAction);}
        }
        run();
    },[pendingAction,sessionKey,favorites,watchlist,watched,clearPendingAction]);

    useEffect(()=>{
        if(!notice)return;
        const timer=setTimeout(()=>setNotice(null),5000);
        return()=>clearTimeout(timer);
    },[notice]);
    if(!notice||notice.sessionKey!==sessionKey)return null;
    return <div className="pending-media-notice" role={notice.error?'alert':'status'}>
        <span>{notice.message}</span><IconButton icon="close" label="Bildirimi kapat" onClick={()=>setNotice(null)}/>
    </div>;
}
