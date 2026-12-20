import {Link} from 'react-router';
import CardMetadata from '../../../card-metadata/CardMetadata';
import {seriesStatusLabels} from '@/features/catalog/data/seriesStatusLabels';

const visibleStatuses = ['Ended', 'Returning Series', 'Canceled'];

export default function HorizontalCardMetadata({content, href, contentType}) {
    const {title, status} = content;
    const statusLabel = contentType === 'series' && visibleStatuses.includes(status)
        ? seriesStatusLabels[status]
        : null;
    return (
        <>
            <h3 className="content-card-info__title">
                <Link to={href} title={title}>{title}</Link>
            </h3>
            <div className="content-card-info__metadata">
                <CardMetadata content={content} contentType={contentType} showEpisodes />
                {statusLabel && <p className="series-card-status">{statusLabel}</p>}
            </div>
        </>
    );
}
