import {useEffect, useRef, useState} from 'react';
import {getMovieDetails} from '@/features/catalog/api/movieApi';
import {getSeriesDetails} from '@/features/catalog/api/seriesApi';
import {getCollectionItemKey} from '../utils/collectionMediaResults';

const MAX_CONCURRENT_REQUESTS = 4;

export function useCollectionMediaDetails(entries, requested = entries) {
    const cache = useRef(new Map());
    const [records, setRecords] = useState(new Map());
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        const {signal} = controller;
        const pending = requested.filter((entry) => !cache.current.has(getCollectionItemKey(entry)));
        let index = 0;

        async function loadPending() {
            while (!signal.aborted && index < pending.length) {
                const entry = pending[index++];
                const getDetails = entry.mediaType === 'series' ? getSeriesDetails : getMovieDetails;
                let record;

                try {
                    record = {content: await getDetails(entry.tmdbId, signal), failed: false};
                } catch {
                    record = {content: null, failed: true};
                }

                if (signal.aborted) return;
                cache.current.set(getCollectionItemKey(entry), record);
                setRecords(new Map(cache.current));
            }
        }

        Array.from({length: Math.min(pending.length, MAX_CONCURRENT_REQUESTS)}, loadPending);
        return () => controller.abort();
    }, [requested, attempt]);

    function retry(entry) {
        cache.current.delete(getCollectionItemKey(entry));
        setRecords(new Map(cache.current));
        setAttempt((value) => value + 1);
    }

    return {
        items: entries.map((entry) => ({...entry, ...records.get(getCollectionItemKey(entry))})),
        retry,
    };
}
