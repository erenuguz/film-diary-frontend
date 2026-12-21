import CardScore from './CardScore';
import CardVoteCount from './CardVoteCount';

export default function CardRatingSummary({rating, voteCount}) {
    if (!(voteCount > 0 && Number.isFinite(rating))) {
        return <p className="card-side-panel__rating">Henüz puan yok</p>;
    }

    return (
        <div className="card-side-panel__rating">
            <CardScore rating={rating} />
            <CardVoteCount voteCount={voteCount} />
        </div>
    );
}
