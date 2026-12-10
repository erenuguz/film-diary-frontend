import {Link} from 'react-router';
import './MovieHorizontalPoster.css';

export default function MovieHorizontalPoster({movie}) {
    return (
        <Link
            to={`/movies/${movie.id}`}
            className="movie-horizontal-poster"
            aria-label={`${movie.title} detaylarını aç`}
        >
            {movie.posterUrl ? (
                <img
                    className="movie-horizontal-poster__image"
                    src={movie.posterUrl}
                    alt=""
                    loading="lazy"
                    decoding="async"
                />
            ) : (
                <span className="movie-horizontal-poster__empty" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <rect x="4" y="3" width="16" height="18" rx="2" />
                        <path d="M8 3v18M16 3v18M4 8h4M4 16h4M16 8h4M16 16h4" />
                    </svg>
                    <span>Afiş yok</span>
                </span>
            )}
        </Link>
    );
}
