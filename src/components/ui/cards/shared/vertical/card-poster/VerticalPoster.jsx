import VerticalPosterImage from './card-image/VerticalPosterImage';
import CardRating from './card-rating/CardRating';
import CardFavoriteButton from '@/components/ui/cards/shared/card-favorite-button/CardFavoriteButton';
import CardActions from './card-actions/CardActions';

export default function VerticalPoster({
    title,
    posterUrl,
    rating,
    voteCount,
    href,
    favorite,
    listed,
    onFavoriteToggle,
    onListToggle,
}) {
    return (
        <div className="vertical-poster">
            <VerticalPosterImage title={title} posterUrl={posterUrl} href={href} />
            <CardRating rating={rating} voteCount={voteCount} />
            <CardFavoriteButton title={title} className="vertical-poster__favorite" favorite={favorite} onToggle={onFavoriteToggle} />
            <CardActions href={href} listed={listed} onListToggle={onListToggle} />
        </div>
    );
}
