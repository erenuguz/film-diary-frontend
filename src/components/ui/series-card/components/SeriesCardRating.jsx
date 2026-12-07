import './SeriesCardRating.css';

export default function SeriesCardRating({rating}) {
    const value = Number.isFinite(rating) ? rating : 0;

    return (
        <span
            className="series-card-rating"
            aria-label={`TMDB puanı: 10 üzerinden ${value}`}
        >
            <span className="series-card-rating__star" aria-hidden="true">
                ★
            </span>

            <span className="series-card-rating__value">
                {value.toFixed(1)}
            </span>
        </span>
    );
}
