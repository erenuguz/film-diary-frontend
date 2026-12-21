import {Link} from 'react-router';

export default function HorizontalCardMetadata({content, href, facts, statusLabel}) {
    const {title} = content;
    const genreLabel = content.genres?.filter(Boolean).slice(0, 2).join(' · ');

    return (
        <>
            <h3 className="content-card-info__title">
                <Link to={href} title={title}>{title}</Link>
            </h3>
            <div className="content-card-info__metadata">
                <div className="content-card-metadata">
                    <p title={facts}>{facts}</p>
                    {genreLabel && <p className="content-card-metadata__genres" title={genreLabel}>{genreLabel}</p>}
                </div>
                {statusLabel && <p className="series-card-status">{statusLabel}</p>}
            </div>
        </>
    );
}
