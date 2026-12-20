const ratingFormat = new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
});

export default function CardScore({rating}) {
    return (
        <p>
            <span className="card-side-panel__star" aria-hidden="true">★</span>
            <strong>{ratingFormat.format(rating)}</strong>
            <span>/ 10</span>
        </p>
    );
}
