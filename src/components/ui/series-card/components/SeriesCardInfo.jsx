import {Link} from 'react-router';
import SeriesCardStatus from './SeriesCardStatus';
import SeriesCardRating from './SeriesCardRating';
import './SeriesCardInfo.css';

export default function SeriesCardInfo({series}) {
    const startYear = series.firstAirDate?.slice(0, 4);
    const endYear = series.lastAirDate?.slice(0, 4);

    let years = startYear || '—';

    if (startYear && series.status === 'Returning Series') {
        years = `${startYear}–`;
    } else if (
        startYear &&
        endYear &&
        ['Ended', 'Canceled'].includes(series.status)
    ) {
        years = `${startYear}–${endYear}`;
    }

    return (
        <div className="series-card-info">
            <SeriesCardStatus status={series.status} />

            <h3 className="series-card-info__title">
                <Link to={`/series/${series.id}`} title={series.title}>
                    {series.title}
                </Link>
            </h3>

            <div className="series-card-info__meta">
                <div className="series-card-info__details">
                    <span>{years}</span>

                    {series.numberOfSeasons > 0 && (
                        <span>· {series.numberOfSeasons} sezon</span>
                    )}
                </div>

                <SeriesCardRating rating={series.rating} />
            </div>
        </div>
    );
}
