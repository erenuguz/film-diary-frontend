import {Link} from 'react-router';
import './SeriesHorizontalPoster.css';

export default function SeriesHorizontalPoster({series}) {
    return (
        <Link
            to={`/series/${series.id}`}
            className="series-horizontal-poster"
            aria-label={`${series.title} dizisinin detaylarını aç`}
        >
            {series.posterUrl ? (
                <img
                    className="series-horizontal-poster__image"
                    src={series.posterUrl}
                    alt=""
                    loading="lazy"
                    decoding="async"
                />
            ) : (
                <span className="series-horizontal-poster__empty">
                    Afiş yok
                </span>
            )}
        </Link>
    );
}
