import {Link} from 'react-router';
import SeriesCardFavorite from './SeriesCardFavorite';
import './SeriesCardPoster.css';

export default function SeriesCardPoster({series}) {
    return (
        <div className="series-card-poster">
            <Link
                to={`/series/${series.id}`}
                className="series-card-poster__link"
                aria-label={`${series.title} dizi detaylarını aç`}
            >
                {series.posterUrl && (
                    <img
                        src={series.posterUrl}
                        alt=""
                        loading="lazy"
                        className="series-card-poster__image"
                    />
                )}
            </Link>

            <SeriesCardFavorite title={series.title} />
        </div>
    );
}
