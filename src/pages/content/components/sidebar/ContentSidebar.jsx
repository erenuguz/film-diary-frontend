import ContentRating from './ContentRating';
import DiaryPreview from './DiaryPreview';
import WatchProvidersPreview from './WatchProvidersPreview';
import './ContentSidebar.css';

export default function ContentSidebar({diary, rating, voteCount}) {
    return (
        <aside className="content-sidebar" aria-label="Puan ve izleme bilgileri">
            <ContentRating rating={rating} voteCount={voteCount} />
            <DiaryPreview diary={diary} />
            <WatchProvidersPreview />
        </aside>
    );
}
