import {Link} from 'react-router';
import MovieCardRating from './MovieCardRating';
import MovieCardMenu from './MovieCardMenu';
import './MovieCardPoster.css';

export default function MovieCardPoster({movie}) {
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

            <MovieCardRating rating={movie.rating} />
            <MovieCardMenu />
        </div>
    );
}
