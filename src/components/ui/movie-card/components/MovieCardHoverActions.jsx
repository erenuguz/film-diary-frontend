import {Link} from 'react-router';
import './MovieCardHoverActions.css';

export default function MovieCardHoverActions({movie, onListOpen}) {
    return (
        <div className="movie-card-hover-actions">
            <button type="button" onClick={onListOpen}>+ Listene ekle</button>
            <Link to={`/movies/${movie.id}`} aria-label={`${movie.title} detaylarını aç`}>Detay</Link>
        </div>
    );
}
