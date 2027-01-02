import {useContext} from 'react';
import {WatchedContext} from '@/features/watched/WatchedContext';
import {useMediaCollection} from '@/features/collection/hooks/useMediaCollection';
import {WatchlistContext} from './WatchlistContext';
import {getWatchlist, updateWatchlist} from './api/watchlistApi';

export default function WatchlistProvider({children}) {
    const watchlist = useMediaCollection(getWatchlist, updateWatchlist);

    const watched = useContext(WatchedContext);

    function isPending(mediaType, tmdbId) {
        return watchlist.isPending(mediaType, tmdbId) || watched.isPending(mediaType, tmdbId);
    }

    function setItem(mediaType, tmdbId, saved) {
        if (watched.isPending(mediaType, tmdbId)) return;
        return watchlist.setItem(mediaType, tmdbId, saved);
    }

    return (
        <WatchlistContext.Provider value={{...watchlist, isPending, setItem}}>
            {children}
        </WatchlistContext.Provider>
    );
}
