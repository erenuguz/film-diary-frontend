import PreviewImage from '@/pages/content/components/preview-image/PreviewImage';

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
                <PreviewImage src={stillUrl} />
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
