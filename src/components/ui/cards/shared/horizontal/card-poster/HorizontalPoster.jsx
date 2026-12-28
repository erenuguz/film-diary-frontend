import HorizontalPosterImage from './card-image/HorizontalPosterImage';
import CardFavoriteButton from '@/components/ui/cards/shared/card-favorite-button/CardFavoriteButton';

export default function HorizontalPoster({
    title,
    posterUrl,
    href,
    mediaType,
    tmdbId,
}) {
    return (
        <div className="content-card-poster">
            <HorizontalPosterImage
                title={title}
                posterUrl={posterUrl}
                href={href}
            />
            <CardFavoriteButton
                title={title}
                mediaType={mediaType}
                tmdbId={tmdbId}
                className="content-card-favorite"
            />
        </div>
    );
}
