import './CardRating.css';

export default function CardRating({rating, voteCount}) {
    if (voteCount <= 0 || !Number.isFinite(rating)) return null;

    const value = rating;

    return (
        <span className="content-card-rating" aria-label={`TMDB puanı: 10 üzerinden ${value}`}>
            <span aria-hidden="true">★</span>
            <span className="content-card-rating__value">{value.toFixed(1)}</span>
        </span>
    );
}
