export default function CardRating({rating, voteCount}) {
    if (!Number.isFinite(rating) || !(voteCount > 0)) return null;

    return (
        <span className="vertical-poster__rating" aria-label={`TMDB puanı: 10 üzerinden ${rating}`}>
            <span aria-hidden="true">★</span>
            <span>{rating.toFixed(1)}</span>
        </span>
    );
}
