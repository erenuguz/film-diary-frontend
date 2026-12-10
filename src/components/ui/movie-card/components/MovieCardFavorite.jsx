import {useState} from 'react';
import './MovieCardFavorite.css';

export default function MovieCardFavorite({title, placement = 'poster'}) {
    const [favorite, setFavorite] = useState(false);

    return (
        <button
            type="button"
            className={`movie-card-favorite${placement === 'inline' ? ' movie-card-favorite--inline' : ''}`}
            aria-label={`${title} favori seçimi`}
            aria-pressed={favorite}
            onClick={() => setFavorite((current) => !current)}
        >
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
            >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
            </svg>
        </button>
    );
}
