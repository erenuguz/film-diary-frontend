import {Link} from 'react-router';

function formatRuntime(minutes) {
    if (!Number.isInteger(minutes) || minutes <= 0) return '';

    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;

    return [hours ? `${hours} sa` : '', rest ? `${rest} dk` : '']
        .filter(Boolean)
        .join(' ');
}

function formatSeriesYears({firstAirDate, lastAirDate, status}) {
    const start = firstAirDate?.slice(0, 4);
    const end = lastAirDate?.slice(0, 4);

    if (!start) return '';
    if (status === 'Returning Series') return `${start}–`;
    if (end && ['Ended', 'Canceled'].includes(status)) return `${start}–${end}`;
    return start;
}

export default function VerticalCardInfo({content, contentType, href}) {
    const isSeries = contentType === 'series';
    const year = isSeries
        ? formatSeriesYears(content)
        : content.releaseDate?.slice(0, 4) || content.year;

    const seasons = content.numberOfSeasons;
    const duration = isSeries
        ? seasons > 0
            ? `${seasons} sezon`
            : ''
        : formatRuntime(content.runtime);

    const facts = [year, duration].filter(Boolean).join(' · ');
    const genres = content.genres?.filter(Boolean).slice(0, 2).join(' · ');

    return (
        <div className="vertical-card-info">
            <h3 className="vertical-card-info__title">
                <Link to={href} title={content.title}>
                    {content.title}
                </Link>
            </h3>

            {facts && <p title={facts}>{facts}</p>}
            {genres && (
                <p className="vertical-card-info__genres" title={genres}>
                    {genres}
                </p>
            )}
        </div>
    );
}
