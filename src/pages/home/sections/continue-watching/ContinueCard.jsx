import {useContext,useState} from 'react';
import {Link} from 'react-router';
import Button from '@/components/ui/button/Button';
import FallbackImage from '@/components/ui/fallback-image/FallbackImage';
import {WatchlistContext} from '@/features/watchlist/WatchlistContext';
import {updateEpisodeProgress} from '@/features/episodes/api/episodeProgressApi';
import {episodeHref} from '@/features/episodes/utils/episodeLinks';

export default function ContinueCard({item,signal}) {
    const {seriesId,title,backdropUrl,next,total,watchedCount}=item;
    const watchlist=useContext(WatchlistContext);
    const [pending,setPending]=useState(false);
    const [error,setError]=useState('');
    async function mark() {
        if(pending||signal?.aborted)return;
        setPending(true);setError('');
        try {
            await updateEpisodeProgress(seriesId,next.season,next.episode,true,signal);
            if(!signal?.aborted){
                watchlist.removeFromCache('series',seriesId);
                window.dispatchEvent(new Event('film-diary:episode-progress'));
            }
        } catch(failure) {
            if(!signal?.aborted)setError(failure.message||'Bölüm işaretlenemedi.');
        } finally {setPending(false);}
    }
    return <article className="continue-card">
        <Link to={episodeHref(seriesId,next)} className="continue-card__image" aria-label={title+' sıradaki bölüm'}>
            <FallbackImage src={backdropUrl} alt="" kind="tv" loading="lazy" className="continue-card__backdrop"/>
        </Link>
        <div className="continue-card__details">
            <Link to={episodeHref(seriesId,next)}><h3>{title}</h3></Link>
            <p>{next.season}. Sezon · {next.episode}. Bölüm</p>
            {total>0&&<><progress value={watchedCount} max={total} aria-label="Yayınlanmış bölüm ilerlemesi"/><small>{watchedCount} / {total} bölüm</small></>}
            <Button size="small" variant="secondary" loading={pending} onClick={mark}>Bölümü izledim</Button>
            {error&&<p role="alert">{error}</p>}
        </div>
    </article>;
}
