import {useContext, useMemo} from 'react';
import Button from '@/components/ui/button/Button';
import {ratingKey, RatingsContext} from '@/features/ratings/RatingsContext';
import {WatchedContext} from '@/features/watched/WatchedContext';
import CollectionMediaPage from '../components/collection-media/CollectionMediaPage';
import WatchedRating from './components/watched-rating/WatchedRating';
import watchedSortGroups from './data/watchedSortGroups';

function renderRating({personalScore,mediaType}) {
    return <><WatchedRating score={personalScore}/>{mediaType==='series'&&<small>Önceki dizi izleme kaydı · Bölüm ilerlemesi değildir.</small>}</>;
}

export default function WatchedPage() {
    const watched = useContext(WatchedContext);
    const {scores, status, retry} = useContext(RatingsContext);
    const entries = useMemo(() => watched.items.map((item) => ({
        ...item,
        personalScore: scores?.get(ratingKey(item.mediaType, item.tmdbId)),
    })), [watched.items, scores]);

    return (
        <CollectionMediaPage
            entries={entries}
            status={watched.status}
            retryLoad={watched.retry}
            title="İzlediklerim"
            searchLabel="İzlediklerinde ara"
            emptyMessage="Henüz izlediğin bir içeriği işaretlemedin."
            sortGroups={watchedSortGroups}
            showWatchStatus={false}
            renderItemDetails={status === 'ready' ? renderRating : undefined}
            listNotice={status === 'error' && (
                <div role="alert">
                    Puanlar yüklenemedi. <Button size="small" variant="secondary" onClick={retry}>Tekrar dene</Button>
                </div>
            )}
        />
    );
}
