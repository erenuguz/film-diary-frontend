import {seriesStatusLabels} from '@/features/catalog/data/seriesStatusLabels';
import './SeriesCardStatus.css';

const cardStatuses = ['Ended', 'Returning Series', 'Canceled'];

export default function SeriesCardStatus({status}) {
    const label = cardStatuses.includes(status) ? seriesStatusLabels[status] : null;
    return label ? <p className="series-card-status">{label}</p> : null;
}
