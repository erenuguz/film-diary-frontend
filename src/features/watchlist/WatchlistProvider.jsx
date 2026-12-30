import {useMediaCollection} from '@/features/collection/hooks/useMediaCollection';
import {WatchlistContext} from './WatchlistContext';
import {getWatchlist, updateWatchlist} from './api/watchlistApi';

export default function WatchlistProvider({children}) {
    const watchlist = useMediaCollection(getWatchlist, updateWatchlist);

    return (
        <WatchlistContext.Provider value={watchlist}>
            {children}
        </WatchlistContext.Provider>
    );
}
