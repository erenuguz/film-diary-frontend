import {useEffect, useState} from 'react';
import {getDiscoverResults} from '@/features/catalog/api/discoverApi';

export function useDiscoverContents(filters, {enabled = true} = {}) {
    const [attempt, setAttempt] = useState(0);
    const [state, setState] = useState({
        requestKey: null,
        items: [],
        totalPages: 0,
        totalResults: 0,
        error: null,
    });
    const requestKey = JSON.stringify({...filters, query: filters.query.trim(), attempt});

    useEffect(() => {
        if (!enabled) return;

        const controller = new AbortController();
        const params = JSON.parse(requestKey);
        const {query, yearFrom, yearTo, minRating, maxRating} = params;
        const hasTypedFilter = Boolean(query) || [yearFrom, yearTo, minRating, maxRating]
            .some((value) => value !== '');

        const timer = setTimeout(async () => {
            try {
                const response = await getDiscoverResults({...params, signal: controller.signal});

                if (!controller.signal.aborted) {
                    setState({
                        requestKey,
                        items: response.items,
                        totalPages: Math.min(response.totalPages, 500),
                        totalResults: response.totalResults,
                        error: null,
                    });
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setState({
                        requestKey,
                        items: [],
                        totalPages: 0,
                        totalResults: 0,
                        error: error.message,
                    });
                }
            }
        }, hasTypedFilter ? 400 : 0);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [requestKey, enabled]);

    const loading = enabled && state.requestKey !== requestKey;
    const hasCurrentResult = enabled && !loading;

    return {
        items: hasCurrentResult ? state.items : [],
        totalPages: hasCurrentResult ? state.totalPages : 0,
        totalResults: hasCurrentResult ? state.totalResults : 0,
        error: hasCurrentResult ? state.error : null,
        loading,
        retry: () => setAttempt((current) => current + 1),
    };
}
