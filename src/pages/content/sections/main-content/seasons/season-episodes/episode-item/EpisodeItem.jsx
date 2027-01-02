import Button from '@/components/ui/button/Button';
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

export default function EpisodeItem({episode, season, watched, status, pending, onWatched}) {
    const {number, title, runtime, airDate, stillUrl} = episode;
    const metadata = [
        `${number}. Bölüm`,
        runtime > 0 ? `${runtime} dk` : '',
        formatAirDate(airDate),
    ].filter(Boolean).join(' · ');

    const upcoming = /^\d{4}-\d{2}-\d{2}$/.test(airDate ?? '') && airDate > turkeyDate.format();
    const watchedLabel = watched ? 'İzledim' : 'İzlendi olarak işaretle';

    return (
        <li id={episodeAnchor(season, number)} tabIndex={-1}>
            {stillUrl ? (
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
                <strong>{title?.trim() || `${number}. Bölüm`}</strong>
                <span>{metadata}</span>
                {upcoming ? <span>Henüz yayınlanmadı</span> : (
                    <Button className="season-episodes__mark" size="small" variant="secondary"
                        aria-label={`${number}. bölüm · ${watchedLabel}`}
                        aria-pressed={watched} disabled={status === 'loading' || status === 'error' || pending}
                        popoverTarget={status === 'guest' ? 'header-login-popover' : undefined}
                        onClick={status === 'ready' ? () => onWatched(season, number, !watched) : undefined}>
                        {watched ? '✓ İzledim' : watchedLabel}
                    </Button>
                )}
            </div>
        </li>
    );
}
