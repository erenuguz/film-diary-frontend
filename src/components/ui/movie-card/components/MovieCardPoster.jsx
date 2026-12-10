import {useState} from 'react';
import MovieCardRating from './MovieCardRating';
import MovieCardHoverActions from './MovieCardHoverActions';
import {Link} from 'react-router';
import MovieCardFavorite from './MovieCardFavorite';
import './MovieCardPoster.css';

export default function MovieCardPoster({movie}) {
    const [menuOpen, setMenuOpen] = useState(false);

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
            <MovieCardHoverActions
                movie={movie}
                onListOpen={() => setMenuOpen(true)}
            />
            <MovieCardFavorite title={movie.title} />
        </div>
    );
}
