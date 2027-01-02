import PersonalRatingPanel from '@/features/ratings/components/personal-rating-panel/PersonalRatingPanel';
import ContentRating from './content-rating/ContentRating';
import './ContentSidebar.css';

export default function ContentSidebar({mediaType, tmdbId, rating, voteCount}) {
    return (
        <aside className="content-sidebar" aria-label="Puan bilgileri">
            <PersonalRatingPanel mediaType={mediaType} tmdbId={tmdbId} />
            <ContentRating rating={rating} voteCount={voteCount} />
        </aside>
    );
}
