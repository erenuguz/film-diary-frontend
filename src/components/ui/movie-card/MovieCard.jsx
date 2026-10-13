import './MovieCard.css';
import {Link} from 'react-router';

export default function MovieCard({movie}) {
    const {id, title, year, rating, posterUrl, genres = []} = movie;
    return (
        <article className="movie-card">
            <Link to={`/movies/${id}`} className="movie-card__link">
                <div className="movie-card__poster">
                    {posterUrl ? (
                        <img
                            src={posterUrl}
                            alt=""
                            loading="lazy"
                            className="movie-card__image"
                        />
                    ) : (
                        <span className="movie-card__placeholder">
                            Afiş yakında
                        </span>
                    )}
                </div>

                <div className="movie-card__content">
                    <h3 className="movie-card__title">{title}</h3>

                    <div className="movie-card__meta">
                        <span>{year}</span>

                        {rating != null && (
                            <span
                                className="movie-card__rating"
                                aria-label={`10 üzerinden ${rating} puan`}
                            >
                                <span aria-hidden="true">★ </span>
                                {rating}
                            </span>
                        )}
                    </div>
                    {genres.length > 0 && (
                        <p className="movie-card__genres">
                            {genres.join(' · ')}
                        </p>
                    )}
                </div>
            </Link>
        </article>
    );
}
