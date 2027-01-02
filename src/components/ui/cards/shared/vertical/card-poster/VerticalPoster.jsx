import {useContext} from 'react';
import {WatchedContext} from '@/features/watched/WatchedContext';
import Icon from '@/components/ui/icon/Icon';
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
    const watched = useContext(WatchedContext);
    const seen = mediaType === 'movie' && watched.status === 'ready' && watched.hasItem(mediaType, tmdbId);
    return (
        <div className="vertical-poster">
            <VerticalPosterImage
                title={title}
                posterUrl={posterUrl}
                href={href}
            />
            <CardRating rating={rating} voteCount={voteCount} />
            {seen && <span className="vertical-poster__watched"><Icon name="check" size={14}/> İzlendi</span>}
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
