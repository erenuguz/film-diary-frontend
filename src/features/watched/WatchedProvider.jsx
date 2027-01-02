import {useMediaCollection} from '@/features/collection/hooks/useMediaCollection';
import {getWatched, updateWatched} from './api/watchedApi';
import {WatchedContext} from './WatchedContext';

export default function WatchedProvider({children}) {
    const watched = useMediaCollection(getWatched, updateWatched);

    return (
        <WatchedContext.Provider value={watched}>
            {children}
        </WatchedContext.Provider>
    );
}
