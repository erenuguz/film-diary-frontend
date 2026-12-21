import ContentRating from './content-rating/ContentRating';
import './ContentSidebar.css';

export default function ContentSidebar({rating, voteCount}) {
    return (
        <aside className="content-sidebar" aria-label="Puan bilgileri">
            <ContentRating rating={rating} voteCount={voteCount} />
        </aside>
    );
}
