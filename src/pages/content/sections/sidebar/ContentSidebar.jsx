import ContentPlatforms from './content-platforms/ContentPlatforms';
import PersonalRatingPanel from '@/features/ratings/components/personal-rating-panel/PersonalRatingPanel';
import ContentRating from './content-rating/ContentRating';
import './ContentSidebar.css';

export default function ContentSidebar({mediaType, tmdbId, rating, voteCount, credits, creditsFailed}) {
    return (
        <aside className="content-sidebar" aria-label="Puan ve platform bilgileri">
            <PersonalRatingPanel mediaType={mediaType} tmdbId={tmdbId} />
            <ContentRating rating={rating} voteCount={voteCount} />
            <ContentPlatforms credits={credits} failed={creditsFailed} />
        </aside>
    );
}
