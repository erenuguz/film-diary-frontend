import VerticalPosterImage from './card-image/VerticalPosterImage';
import CardRating from './card-rating/CardRating';
import CardFavorite from './card-favorite/CardFavorite';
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
            <CardFavorite title={title} favorite={favorite} onToggle={onFavoriteToggle} />
            <CardActions href={href} listed={listed} onListToggle={onListToggle} />
        </div>
    );
}
