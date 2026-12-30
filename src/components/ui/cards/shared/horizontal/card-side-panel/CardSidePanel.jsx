import CardRatingSummary from './rating-summary/CardRatingSummary';
import CardActions from '../../card-actions/CardActions';
import CardPlatforms from './card-platforms/CardPlatforms';
import './CardSidePanel.css';

export default function CardSidePanel({content, mediaType, providers}) {
    return (
        <div className="card-side-panel">
            <CardRatingSummary rating={content.rating} voteCount={content.voteCount} />
            <CardActions
                title={content.title}
                mediaType={mediaType}
                tmdbId={content.id}
                posterUrl={content.posterUrl}
                className="card-side-panel__actions"
            />
            <CardPlatforms providers={providers} />
        </div>
    );
}
