import './EpisodeItem.css';

const dateFormat = new Intl.DateTimeFormat('tr-TR', {
    dateStyle: 'medium',
    timeZone: 'UTC',
});

function formatAirDate(airDate) {
    if (!airDate) return '';
    const date = new Date(airDate);
    return Number.isNaN(date.getTime()) ? '' : dateFormat.format(date);
}

export default function EpisodeItem({episode}) {
    const {number, title, runtime, airDate, stillUrl} = episode;
    const metadata = [
        `${number}. Bölüm`,
        runtime > 0 ? `${runtime} dk` : '',
        formatAirDate(airDate),
    ].filter(Boolean).join(' · ');

    return (
        <li>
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
            </div>
        </li>
    );
}
