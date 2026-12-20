import {Link} from 'react-router';

function formatRuntime(minutes) {
    if (!Number.isInteger(minutes) || minutes <= 0) return null;
    const hours = Math.floor(minutes / 60);
    const remainder = minutes % 60;
    return [hours ? `${hours} sa` : '', remainder ? `${remainder} dk` : '']
        .filter(Boolean)
        .join(' ');
}

function seriesYears(content) {
    const startYear = content.firstAirDate?.slice(0, 4);
    const endYear = content.lastAirDate?.slice(0, 4);
    let years = startYear || '—';

    if (startYear && content.status === 'Returning Series') {
        years = `${startYear}–`;
    } else if (startYear && endYear && ['Ended', 'Canceled'].includes(content.status)) {
        years = `${startYear}–${endYear}`;
    }

    return years;
}

export default function VerticalCardInfo({content, href, contentType}) {
    const {title} = content;
    const items = contentType === 'series'
        ? [
            seriesYears(content),
            content.numberOfSeasons > 0 ? `${content.numberOfSeasons} sezon` : '',
        ]
        : [content.releaseDate?.slice(0, 4) || content.year || '—', formatRuntime(content.runtime)];
    const facts = items.filter(Boolean).join(' · ');
    const genreLabel = content.genres?.filter(Boolean).slice(0, 2).join(' · ');

    return (
        <div className="content-card-info">
            <h3 className="content-card-info__title">
                <Link to={href} title={title}>{title}</Link>
            </h3>
            <div className="content-card-info__metadata">
                <div className="content-card-metadata">
                    <p title={facts}>{facts}</p>
                    {genreLabel && <p className="content-card-metadata__genres" title={genreLabel}>{genreLabel}</p>}
                </div>
            </div>
        </div>
    );
}
