import './MovieCardRating.css';

export default function MovieCardRating({rating, placement = 'poster'}) {
    const value = Number.isFinite(rating) ? rating : 0;

    return (
        <span
            className={`movie-card-rating${placement === 'inline' ? ' movie-card-rating--inline' : ''}`}
            aria-label={`TMDB puanı: 10 üzerinden ${value}`}
        >
            <span className="movie-card-rating__star" aria-hidden="true">
                ★
            </span>

            <span className="movie-card-rating__value">{value.toFixed(1)}</span>
        </span>
    );
}
