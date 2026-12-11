import './CardRating.css';

export default function CardRating({rating}) {
    const value = Number.isFinite(rating) ? rating : 0;

    return (
        <span className="content-card-rating" aria-label={`TMDB puanı: 10 üzerinden ${value}`}>
            <span aria-hidden="true">★</span>
            <span className="content-card-rating__value">{value.toFixed(1)}</span>
        </span>
    );
}
