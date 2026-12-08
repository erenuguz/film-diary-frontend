import {useEffect, useState} from 'react';
import discoverData from '../data/discoverData';

export function useDiscoverContents(
    category,
    page,
    query = '',
    genreIds = [],
    yearFrom = '',
    yearTo = '',
    sort = 'popular',
    minRating = '',
    maxRating = ''
) {
    const [state, setState] = useState({
        requestKey: null,
        items: [],
        totalPages: 0,
        totalResults: 0,
        error: null,
    });

    const searchTerm = query.trim();
    const genreKey = genreIds.join(',');

    const requestKey = JSON.stringify([
        category,
        page,
        searchTerm,
        genreKey,
        yearFrom,
        yearTo,
        sort,
        minRating,
        maxRating,
    ]);

    useEffect(() => {
        let isActive = true;

        const timer = setTimeout(
            async () => {
                try {
                    const source = discoverData[category];

                    const selectedGenreIds = genreKey
                        ? genreKey.split(',').map(Number)
                        : [];

                    const response = searchTerm
                        ? await source.searchPage(searchTerm, page)
                        : await source.loadPage(
                              page,
                              selectedGenreIds,
                              yearFrom,
                              yearTo,
                              sort,
                              minRating,
                              maxRating
                          );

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
            searchTerm ||
                yearFrom !== '' ||
                yearTo !== '' ||
                minRating !== '' ||
                maxRating !== ''
                ? 400
                : 0
        );

        return () => {
            clearTimeout(timer);
            isActive = false;
        };
    }, [
        category,
        page,
        searchTerm,
        genreKey,
        yearFrom,
        yearTo,
        sort,
        requestKey,
        minRating,
        maxRating,
    ]);

    const loading = state.requestKey !== requestKey;

    return {
        items: loading ? [] : state.items,
        totalPages: loading ? 0 : state.totalPages,
        totalResults: loading ? 0 : state.totalResults,
        error: loading ? null : state.error,
        loading,
    };
}
