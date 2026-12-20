import {Link} from 'react-router';
import './CardInfo.css';

export default function CardInfo({
    title,
    href,
    metadata,
    status,
    overview,
    credits,
}) {
    return (
        <div className="content-card-info">
            <h3 className="content-card-info__title">
                <Link to={href} title={title}>
                    {title}
                </Link>
            </h3>
            <div className="content-card-info__metadata">
                {metadata}
                {status}
            </div>
            {overview?.trim() && (
                <p className="content-card-info__overview">{overview}</p>
            )}
            {credits}
        </div>
    );
}
