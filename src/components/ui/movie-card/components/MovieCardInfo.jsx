import {Link} from 'react-router';
import './MovieCardInfo.css';

export default function MovieCardInfo({movie}) {
    const genres = movie.genres ?? [];

    return (
        <div className="movie-card-info">
            <h3 className="movie-card-info__title">
                <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
            </h3>

            {genres.length > 0 && (
                <p className="movie-card-info__genres">{genres.join(' · ')}</p>
            )}
        </div>
    );
}
