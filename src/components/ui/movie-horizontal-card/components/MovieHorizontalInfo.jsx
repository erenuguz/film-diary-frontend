import {Link} from 'react-router';
import MovieCardFavorite from '@/components/ui/movie-card/components/MovieCardFavorite';
import MovieCardRating from '@/components/ui/movie-card/components/MovieCardRating';
import './MovieHorizontalInfo.css';

export default function MovieHorizontalInfo({movie}) {
    const year = movie.releaseDate?.slice(0, 4) || movie.year || '—';
    const genres = movie.genres?.slice(0, 2).join(' · ');

    return (
        <div className="movie-horizontal-info">
            <div className="movie-horizontal-info__heading">
                <h3 className="movie-horizontal-info__title">
                    <Link to={`/movies/${movie.id}`} title={movie.title}>
                        {movie.title}
                    </Link>
                </h3>
                <MovieCardRating rating={movie.rating} placement="inline" />
            </div>

            <p className="movie-horizontal-info__meta">
                <span>{year}</span>
                {genres && <span title={movie.genres.join(' · ')}>· {genres}</span>}
            </p>

            {movie.overview?.trim() && (
                <p className="movie-horizontal-info__overview">{movie.overview}</p>
            )}

            <div className="movie-horizontal-info__actions">
                <MovieCardFavorite title={movie.title} placement="inline" />
            </div>
        </div>
    );
}
