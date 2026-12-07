import {useEffect, useState} from 'react';
import discoverData from '../data/discoverData';

export function useDiscoverContents(category, page, query = '') {
    const [state, setState] = useState({
        requestKey: null,
        items: [],
        totalPages: 0,
        totalResults: 0,
        error: null,
    });

    const searchTerm = query.trim();
    const requestKey = JSON.stringify([category, page, searchTerm]);

    useEffect(() => {
        let isActive = true;

        const timer = setTimeout(
            async () => {
                try {
                    const source = discoverData[category];

                    const response = searchTerm
                        ? await source.searchPage(searchTerm, page)
                        : await source.loadPage(page);

                    if (isActive) {
                        setState({
                            requestKey,
                            items: response.items.map(source.mapItem),
                            totalPages: Math.min(response.totalPages, 500),
                            totalResults: response.totalResults,
                            error: null,
                        });
                    }
                } catch (error) {
                    if (isActive) {
                        setState({
                            requestKey,
                            items: [],
                            totalPages: 0,
                            totalResults: 0,
                            error: error.message,
                        });
                    }
                }
            },
            searchTerm ? 300 : 0,
        );

        return () => {
            clearTimeout(timer);
            isActive = false;
        };
    }, [category, page, searchTerm, requestKey]);

    const loading = state.requestKey !== requestKey;

    return {
        items: loading ? [] : state.items,
        totalPages: loading ? 0 : state.totalPages,
        totalResults: loading ? 0 : state.totalResults,
        error: loading ? null : state.error,
        loading,
    };
}
