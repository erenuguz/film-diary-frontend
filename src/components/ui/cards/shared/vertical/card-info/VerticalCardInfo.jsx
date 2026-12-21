import {Link} from 'react-router';

export default function VerticalCardInfo({content, href, facts}) {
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
