import {Link} from 'react-router';
import SeriesCardRating from '@/components/ui/series-card/components/SeriesCardRating';
import SeriesCardStatus from '@/components/ui/series-card/components/SeriesCardStatus';
import MovieCardFavorite from '@/components/ui/movie-card/components/MovieCardFavorite';
import './SeriesHorizontalInfo.css';

export default function SeriesHorizontalInfo({series}) {
    const startYear = series.firstAirDate?.slice(0, 4);
    const endYear = series.lastAirDate?.slice(0, 4);
    const genres = series.genres?.slice(0, 2).join(' · ');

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
        <div className="series-horizontal-info">
            <div className="series-horizontal-info__heading">
                <h3 className="series-horizontal-info__title">
                    <Link to={`/series/${series.id}`} title={series.title}>
                        {series.title}
                    </Link>
                </h3>

                <SeriesCardRating rating={series.rating} />
            </div>

            <p className="series-horizontal-info__meta">
                <span>{years}</span>

                {series.numberOfSeasons > 0 && (
                    <span>· {series.numberOfSeasons} sezon</span>
                )}
            </p>

            {genres && (
                <p className="series-horizontal-info__genres">{genres}</p>
            )}

            {series.overview?.trim() && (
                <p className="series-horizontal-info__overview">
                    {series.overview}
                </p>
            )}

            <div className="series-horizontal-info__actions">
                <SeriesCardStatus status={series.status} />

                <MovieCardFavorite title={series.title} placement="inline" />
            </div>
        </div>
    );
}
