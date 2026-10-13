import {Link} from 'react-router';
import './SeriesCard.css';

export default function SeriesCard({series}) {
    const {
        id,
        title,
        years,
        rating,
        genres = [],
        posterUrl,
        description,
        seasons,
        episodes,
        episodeDuration,
    } = series;

    return (
        <article className="series-card">
            <Link to={`/series/${id}`} className="series-card__link">
                <div className="series-card__poster">
                    {posterUrl ? (
                        <img
                            src={posterUrl}
                            alt=""
                            loading="lazy"
                            className="series-card__image"
                        />
                    ) : (
                        <span className="series-card__placeholder">
                            Afiş yakında
                        </span>
                    )}
                </div>

                <div className="series-card__content">
                    <h3 className="series-card__title">{title}</h3>

                    <div className="series-card__meta">
                        <span>{years}</span>

                        {rating != null && (
                            <span
                                className="series-card__rating"
                                aria-label={`10 üzerinden ${rating} puan`}
                            >
                                <span aria-hidden="true">★ </span>
                                {rating}
                            </span>
                        )}
                    </div>

                    {genres.length > 0 && (
                        <p className="series-card__genres">
                            {genres.join(' · ')}
                        </p>
                    )}

                    {description && (
                        <p className="series-card__description">
                            {description}
                        </p>
                    )}

                    <div className="series-card__meta">
                        {seasons != null && <span>{seasons} sezon</span>}
                        {episodes != null && <span>{episodes} bölüm</span>}
                        {episodeDuration && (
                            <span>Bölüm süresi: {episodeDuration}</span>
                        )}
                    </div>
                </div>
            </Link>
        </article>
    );
}
