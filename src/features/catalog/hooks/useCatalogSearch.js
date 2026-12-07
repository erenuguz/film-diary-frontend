import {useEffect, useState} from 'react';
import {searchMovies, searchSeries} from '../api/catalogApi';
import {toMovie} from '../mappers/movieMapper';
import {toSeries} from '../mappers/seriesMapper';

export function useCatalogSearch(query) {
    const [state, setState] = useState({
        query: '',
        movies: [],
        series: [],
        error: null,
    });

    const searchTerm = query.trim();

    useEffect(() => {
        if (!searchTerm) {
            return;
        }

        let isActive = true;

        const timer = setTimeout(async () => {
            try {
                const [movieResponse, seriesResponse] = await Promise.all([
                    searchMovies(searchTerm),
                    searchSeries(searchTerm),
                ]);

                if (isActive) {
                    setState({
                        query: searchTerm,
                        movies: movieResponse.items.map(toMovie),
                        series: seriesResponse.items.map(toSeries),
                        error: null,
                    });
                }
            } catch (error) {
                if (isActive) {
                    setState({
                        query: searchTerm,
                        movies: [],
                        series: [],
                        error: error.message,
                    });
                }
            }
        }, 300);

        return () => {
            clearTimeout(timer);
            isActive = false;
        };
    }, [searchTerm]);

    const loading = Boolean(searchTerm) && state.query !== searchTerm;
    const hasCurrentResult = Boolean(searchTerm) && !loading;

    return {
        movies: hasCurrentResult ? state.movies : [],
        series: hasCurrentResult ? state.series : [],
        loading,
        error: hasCurrentResult ? state.error : null,
    };
}
