import {useEffect, useState} from 'react';
import discoverData from '../data/discoverData';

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
        const {category, query, page, yearFrom, yearTo, minRating, maxRating} = params;
        const source = discoverData[category];
        const hasTypedFilter = Boolean(query) || [yearFrom, yearTo, minRating, maxRating]
            .some((value) => value !== '');

        const timer = setTimeout(async () => {
            try {
                const options = {signal: controller.signal};
                const response = query
                    ? await source.searchPage(query, page, options)
                    : await source.loadPage(params, options);

                if (!controller.signal.aborted) {
                    setState({
                        requestKey,
                        items: response.items.map(source.mapItem),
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
