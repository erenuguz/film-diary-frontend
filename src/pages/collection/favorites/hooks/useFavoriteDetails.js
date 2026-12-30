import {useEffect, useRef, useState} from 'react';
import {getMovieDetails} from '@/features/catalog/api/movieApi';
import {getSeriesDetails} from '@/features/catalog/api/seriesApi';
import {getFavoriteKey} from '../utils/favoriteResults';

const MAX_CONCURRENT_REQUESTS = 4;

export function useFavoriteDetails(favorites) {
    const cache = useRef(new Map());
    const [records, setRecords] = useState(new Map());
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        const {signal} = controller;
        const pending = favorites.filter((favorite) => !cache.current.has(getFavoriteKey(favorite)));
        let index = 0;

        async function loadPending() {
            while (!signal.aborted && index < pending.length) {
                const favorite = pending[index++];
                const getDetails = favorite.mediaType === 'series' ? getSeriesDetails : getMovieDetails;
                let record;

                try {
                    record = {content: await getDetails(favorite.tmdbId, signal), failed: false};
                } catch {
                    record = {content: null, failed: true};
                }

                if (signal.aborted) return;
                cache.current.set(getFavoriteKey(favorite), record);
                setRecords(new Map(cache.current));
            }
        }

        Array.from({length: Math.min(pending.length, MAX_CONCURRENT_REQUESTS)}, loadPending);
        return () => controller.abort();
    }, [favorites, attempt]);

    function retry(favorite) {
        cache.current.delete(getFavoriteKey(favorite));
        setRecords(new Map(cache.current));
        setAttempt((value) => value + 1);
    }

    return {
        items: favorites.map((favorite) => ({...favorite, ...records.get(getFavoriteKey(favorite))})),
        retry,
    };
}
