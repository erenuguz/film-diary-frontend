import {Link} from 'react-router';
import './MovieCardInfo.css';

export default function MovieCardInfo({movie}) {
    const year = movie.releaseDate?.slice(0, 4) || movie.year || '—';

    return (
        <div className="movie-card-info">
            <h3 className="movie-card-info__title">
                <Link to={`/movies/${movie.id}`} title={movie.title}>
                    {movie.title}
                </Link>
            </h3>
            <div className="movie-card-info__meta">
                <span>{year}</span>
                {movie.genres?.length > 0 && (
                    <span className="movie-card-info__genres" title={movie.genres.join(' · ')}>· {movie.genres.slice(0, 2).join(' · ')}</span>
                )}
            </div>
        </div>
    );
}
