import ContentRating from './components/content-rating/ContentRating';
import DiaryPreview from './components/diary-preview/DiaryPreview';
import WatchProviders from './components/watch-providers/WatchProviders';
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
