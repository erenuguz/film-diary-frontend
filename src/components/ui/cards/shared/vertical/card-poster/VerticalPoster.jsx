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
    mediaType,
    tmdbId,
}) {
    return (
        <div className="vertical-poster">
            <VerticalPosterImage
                title={title}
                posterUrl={posterUrl}
                href={href}
            />
            <CardRating rating={rating} voteCount={voteCount} />
            <CardFavoriteButton
                title={title}
                mediaType={mediaType}
                tmdbId={tmdbId}
                className="vertical-poster__favorite"
            />
            <CardActions
                href={href}
                posterUrl={posterUrl}
                mediaType={mediaType}
                tmdbId={tmdbId}
            />
        </div>
    );
}
