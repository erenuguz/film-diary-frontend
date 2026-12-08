import {useEffect, useState} from 'react';
import {searchMovies, searchSeries} from '../api/catalogApi';
import {toMovie} from '../mappers/movieMapper';
import {toSeries} from '../mappers/seriesMapper';

export function useCatalogSearch(query) {
    const [state, setState] = useState({
        query: '',
        movies: [],
        series: [],
        warnings: [],
        error: null,
    });
    const searchTerm = query.trim();

    useEffect(() => {
        if (!searchTerm) return;

        const controller = new AbortController();
        const timer = setTimeout(async () => {
            const options = {signal: controller.signal};
            const [movies, series] = await Promise.allSettled([
                searchMovies(searchTerm, 1, options).then((data) => data.items.map(toMovie)),
                searchSeries(searchTerm, 1, options).then((data) => data.items.map(toSeries)),
            ]);

            if (controller.signal.aborted) return;

            const moviesFailed = movies.status === 'rejected';
            const seriesFailed = series.status === 'rejected';
            const allFailed = moviesFailed && seriesFailed;
            const warnings = [];

            if (!allFailed && moviesFailed) warnings.push('Film sonuçları şu anda alınamıyor.');
            if (!allFailed && seriesFailed) warnings.push('Dizi sonuçları şu anda alınamıyor.');

            setState({
                query: searchTerm,
                movies: moviesFailed ? [] : movies.value,
                series: seriesFailed ? [] : series.value,
                warnings,
                error: allFailed ? 'Arama şu anda yapılamıyor.' : null,
            });
        }, 300);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [searchTerm]);

    const loading = Boolean(searchTerm) && state.query !== searchTerm;
    const hasCurrentResult = Boolean(searchTerm) && !loading;

    return {
        movies: hasCurrentResult ? state.movies : [],
        series: hasCurrentResult ? state.series : [],
        warnings: hasCurrentResult ? state.warnings : [],
        error: hasCurrentResult ? state.error : null,
        loading,
    };
}
