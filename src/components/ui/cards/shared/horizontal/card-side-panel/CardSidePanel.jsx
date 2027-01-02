import CardActions from '../../card-actions/CardActions';
import CardRatingSummary from './rating-summary/CardRatingSummary';
import CardPlatforms from './card-platforms/CardPlatforms';
import './CardSidePanel.css';

export default function CardSidePanel({content, mediaType, credits, creditsFailed}) {
    return (
        <div className="card-side-panel">
            <div className="card-side-panel__top">
                <CardRatingSummary rating={content.rating} voteCount={content.voteCount} />
                <CardActions
                    title={content.title}
                    mediaType={mediaType}
                    tmdbId={content.id}
                    posterUrl={content.posterUrl}
                    className="card-side-panel__actions"
                />
            </div>
            <CardPlatforms credits={credits} failed={creditsFailed} />
        </div>
    );
}
