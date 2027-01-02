import {useContext} from 'react';
import {WatchlistContext} from '@/features/watchlist/WatchlistContext';
import WatchlistButton from '@/features/watchlist/components/watchlist-button/WatchlistButton';
import CollectionMediaPage from '../components/collection-media/CollectionMediaPage';

function renderUnavailableAction({mediaType, tmdbId}) {
    return <WatchlistButton mediaType={mediaType} tmdbId={tmdbId} variant="secondary" />;
}

export default function WatchlistPage() {
    const {items, status, retry} = useContext(WatchlistContext);

    return (
        <CollectionMediaPage
            entries={items}
            status={status}
            retryLoad={retry}
            title="İzleme Listem"
            searchLabel="İzleme listende ara"
            emptyMessage="İzleme listen henüz boş."
            renderUnavailableAction={renderUnavailableAction}
        />
    );
}
