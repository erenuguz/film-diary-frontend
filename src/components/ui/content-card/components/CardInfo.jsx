import {Link} from 'react-router';
import './CardInfo.css';

export default function CardInfo({
    title,
    href,
    metadata,
    status,
    overview,
    credits,
    backdropUrl,
}) {
    return (
        <div
            className="content-card-info"
            data-backdrop={backdropUrl ? 'true' : undefined}
            style={
                backdropUrl
                    ? {
                          '--content-card-backdrop-image': `url(${JSON.stringify(backdropUrl)})`,
                      }
                    : undefined
            }
        >
            <h3 className="content-card-info__title">
                <Link to={href} title={title}>
                    {title}
                </Link>
            </h3>
            {metadata}
            {status}
            {credits}
            {overview?.trim() && (
                <p className="content-card-info__overview">{overview}</p>
            )}
        </div>
    );
}
