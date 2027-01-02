import VerticalPosterImage from './card-image/VerticalPosterImage';
import CardRating from './card-rating/CardRating';
import CardActions from '../../card-actions/CardActions';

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
            <CardActions
                title={title}
                mediaType={mediaType}
                tmdbId={tmdbId}
                posterUrl={posterUrl}
                className="vertical-poster__controls"
            />
        </div>
    );
}
