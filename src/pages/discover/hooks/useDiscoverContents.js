import {useEffect, useState} from 'react';
import {getDiscoverResults} from '@/features/catalog/api/discoverApi';

const MAX_SOURCE_PAGES = 8;
const EMPTY_IDS = new Set();

export function useDiscoverContents(filters, {enabled = true, excludedIds = EMPTY_IDS, direction = 1} = {}) {
    const [attempt, setAttempt] = useState(0);
    const [state, setState] = useState(null);
    const requestKey = JSON.stringify({...filters, query: filters.query.trim(), attempt});

    const current = state?.excludedIds === excludedIds
        && (state.resolvedKey === requestKey || (state.requestKey === requestKey && state.direction === direction))
        ? state : null;

    useEffect(() => {
        if (!enabled || current) return;

        const controller = new AbortController();
        const params = JSON.parse(requestKey);
        const {query, yearFrom, yearTo, minRating, maxRating} = params;
        const hasTypedFilter = Boolean(query) || [yearFrom, yearTo, minRating, maxRating]
            .some((value) => value !== '');

        const timer = setTimeout(async () => {
            try {
                let page = params.page;
                for (let scanned = 1; scanned <= MAX_SOURCE_PAGES; scanned++) {
                    const response = await getDiscoverResults({...params, page, signal: controller.signal});
                    if (controller.signal.aborted) return;

                    const items = response.items.filter(({id}) => !excludedIds.has(id));
                    const totalPages = Math.min(response.totalPages, 500);
                    const nextPage = page + direction;
                    if (items.length || !response.items.length || scanned === MAX_SOURCE_PAGES
                        || nextPage < 1 || nextPage > totalPages) {
                        setState({
                            requestKey,
                            direction,
                            resolvedKey: JSON.stringify({...params, page}),
                            excludedIds,
                            page,
                            items,
                            totalPages,
                            totalResults: response.totalResults,
                            error: null,
                        });
                        return;
                    }
                    page = nextPage;
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setState({
                        requestKey,
                        direction,
                        excludedIds,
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
    }, [requestKey, enabled, excludedIds, direction, current]);

    return {
        page: enabled ? current?.page : undefined,
        items: enabled ? current?.items ?? [] : [],
        totalPages: enabled ? current?.totalPages ?? 0 : 0,
        totalResults: enabled ? current?.totalResults ?? 0 : 0,
        error: enabled ? current?.error ?? null : null,
        loading: enabled && !current,
        retry: () => setAttempt((value) => value + 1),
    };
}
