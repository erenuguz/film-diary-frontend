import {Link} from 'react-router';
import MovieCardMenu from './MovieCardMenu';
import MovieCardRating from './MovieCardRating';
import './MovieCardPoster.css';

export default function MovieCardPoster({movie, variant = 'default'}) {
    return (
        <div className="movie-card-poster">
            <Link
                to={`/movies/${movie.id}`}
                className="movie-card-poster__link"
                aria-label={`${movie.title} detaylarını aç`}
            >
                {movie.posterUrl && (
                    <img
                        src={movie.posterUrl}
                        alt=""
                        loading="lazy"
                        className="movie-card-poster__image"
                    />
                )}
            </Link>
            {variant === 'featured' && (
                <div className="movie-card-poster__rating">
                    <MovieCardRating rating={movie.rating} />
                </div>
            )}
            <MovieCardMenu />
        </div>
    );
}
