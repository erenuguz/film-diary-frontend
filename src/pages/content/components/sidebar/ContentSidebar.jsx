import ContentRating from './ContentRating';
import DiaryPreview from './DiaryPreview';
import WatchProviders from './WatchProviders';
import './ContentSidebar.css';

export default function ContentSidebar({diary, rating, voteCount, providers, providersFailed, providersLoading}) {
    return (
        <aside className="content-sidebar" aria-label="Puan ve izleme bilgileri">
            <ContentRating rating={rating} voteCount={voteCount} />
            <DiaryPreview diary={diary} />
            <WatchProviders providers={providers} failed={providersFailed} loading={providersLoading} />
        </aside>
    );
}
