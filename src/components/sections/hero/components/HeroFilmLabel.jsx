import {Link} from 'react-router';
import './HeroFilmLabel.css';

export default function HeroFilmLabel({title, movieId}) {
    if (!title || !movieId) return null;

    return (
        <Link
            className="hero-film-label"
            to={`/movies/${movieId}`}
            aria-label={`${title} filminin detaylarını aç`}
        >
            <span className="hero-film-label__title">{title}</span>
        </Link>
    );
}
