import './ContentRating.css';

const ratingFormat = new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
});
const countFormat = new Intl.NumberFormat('tr-TR');

export default function ContentRating({rating, voteCount}) {
    const hasRating = Number.isFinite(rating) && Number.isFinite(voteCount) && voteCount > 0;

    return (
        <section className="content-rating-panel" aria-labelledby="content-rating-title">
            <h2 id="content-rating-title">TMDB puanı</h2>
            {hasRating ? (
                <div className="detail-rating">
                    <p>
                        <span className="detail-rating__star" aria-hidden="true">★</span>
                        <strong>{ratingFormat.format(rating)}</strong>
                        <span> / 10</span>
                    </p>
                    <p>{countFormat.format(voteCount)} değerlendirme</p>
                </div>
            ) : <p className="detail-rating__empty">Henüz değerlendirme yok.</p>}
        </section>
    );
}
