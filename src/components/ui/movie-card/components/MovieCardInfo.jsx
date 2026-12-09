import {Link} from 'react-router';
import MovieCardRating from './MovieCardRating';
import './MovieCardInfo.css';

export default function MovieCardInfo({movie, variant = 'default'}) {
    const year = movie.releaseDate?.slice(0, 4) || movie.year || '—';
    const featured = variant === 'featured';

    return (
        <div className="movie-card-info">
            <h3 className="movie-card-info__title">
                <Link to={`/movies/${movie.id}`} title={movie.title}>
                    {movie.title}
                </Link>
            </h3>
            {featured ? (
                <>
                    <span className="movie-card-info__year">{year}</span>
                    {movie.genres?.length > 0 && (
                        <p className="movie-card-info__genres">
                            {movie.genres.join(' · ')}
                        </p>
                    )}
                </>
            ) : (
                <div className="movie-card-info__meta">
                    <span>{year}</span>
                    <MovieCardRating rating={movie.rating} />
                </div>
            )}
        </div>
    );
}
