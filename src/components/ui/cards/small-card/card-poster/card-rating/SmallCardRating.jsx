const ratingFormat = new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
});

export default function SmallCardRating({rating}) {
    if (!Number.isFinite(rating)) return null;

    return <span className="small-card__score">★ {ratingFormat.format(rating)}</span>;
}
