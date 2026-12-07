import {Link} from 'react-router';
import SeriesCardMenu from './SeriesCardMenu';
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

            <SeriesCardMenu title={series.title} />
        </div>
    );
}
