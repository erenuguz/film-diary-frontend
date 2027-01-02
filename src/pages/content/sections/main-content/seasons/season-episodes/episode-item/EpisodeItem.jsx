import {useAppearance} from '@/features/settings/appearance/AppearanceContext';
import Button from '@/components/ui/button/Button';
import IconButton from '@/components/ui/icon-button/IconButton';
import {useState} from 'react';
import {episodeAnchor} from '@/features/episodes/utils/episodeLinks';
import './EpisodeItem.css';

const dateFormat = new Intl.DateTimeFormat('tr-TR', {
    dateStyle: 'medium',
    timeZone: 'UTC',
});

const turkeyDate = new Intl.DateTimeFormat('sv-SE', {timeZone: 'Europe/Istanbul', dateStyle: 'short'});

function formatAirDate(airDate) {
    if (!airDate) return '';
    const date = new Date(airDate);
    return Number.isNaN(date.getTime()) ? '' : dateFormat.format(date);
}

export default function EpisodeItem({episode, season, watched, status, pending, onWatched, onThrough}) {
    const {number, title, runtime, airDate, stillUrl} = episode;
    const [confirmed, setConfirmed] = useState(false);
    const [revealed,setRevealed]=useState(false);
    const {settings}=useAppearance();
    const hidden=settings.hideEpisodeSpoilers!==false && !watched && !revealed;
    const metadata = [
        `${number}. Bölüm`,
        runtime > 0 ? `${runtime} dk` : '',
        formatAirDate(airDate),
    ].filter(Boolean).join(' · ');

    const upcoming = /^\d{4}-\d{2}-\d{2}$/.test(airDate ?? '') && airDate > turkeyDate.format();
    const unknown = !formatAirDate(airDate);
    const watchedLabel = watched ? 'İzlendi işaretini kaldır' : 'İzlendi olarak işaretle';

    return (
        <li id={episodeAnchor(season, number)} tabIndex={-1}>
            {stillUrl && !hidden ? (
                <span className="season-episodes__image" aria-hidden="true">
                    <img
                        src={stillUrl}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        onError={(event) => { event.currentTarget.hidden = true; }}
                    />
                </span>
            ) : (
                <span className="season-episodes__placeholder" aria-hidden="true" />
            )}
            <div className="season-episodes__description">
                <strong>{hidden ? `${number}. Bölüm` : title?.trim() || `${number}. Bölüm`}</strong>
                <span>{metadata}</span>
                {settings.hideEpisodeSpoilers!==false&&!watched&&<Button size="small" variant="ghost" aria-pressed={revealed} onClick={()=>setRevealed(value=>!value)}>{revealed?'Spoileri gizle':'Bölüm adını ve görselini göster'}</Button>}
                {upcoming ? <span>Henüz yayınlanmadı</span> : (
                    <div className="season-episodes__actions">
                        <IconButton icon="check" label={`${number}. bölüm · ${watchedLabel}`} pressed={watched}
                            variant="secondary" size="small" disabled={status === 'loading' || status === 'error' || pending}
                            popoverTarget={status === 'guest' ? 'header-login-popover' : undefined}
                            onClick={status === 'ready' ? () => {
                                if (unknown && !watched && !confirmed) setConfirmed(true);
                                else { onWatched(season, number, !watched, unknown); setConfirmed(false); }
                            } : undefined} />
                        {watched && <span>İzlendi</span>}
                        {status === 'ready' && !unknown && <Button size="small" variant="ghost" disabled={pending} onClick={() => onThrough?.(number)}>Buraya kadar izledim</Button>}
                    </div>
                )}
                {unknown && <span>Yayın tarihi bilinmiyor</span>}
                {confirmed && <div><span>Bu bölümün yayınlandığından emin misin?</span> <Button size="small" onClick={() => {onWatched(season, number, true, true); setConfirmed(false);}}>Evet, izledim</Button> <Button size="small" variant="ghost" onClick={() => setConfirmed(false)}>Vazgeç</Button></div>}
            </div>
        </li>
    );
}
